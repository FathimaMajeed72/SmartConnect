import { IUpdateAttendanceUseCase } from "../use-case-interfaces/update-attendance.use-case.interface";

import { UpdateAttendanceRequest } from "../dtos/update-attendance.request";
import { UpdateAttendanceResponse } from "../dtos/update-attendance.response";

import { IAttendanceRepository } from "../../domain/repositories/attendance.repository";
import { ITeacherRepository } from "../../../admin/domain/repositories/teacher.repository";
import { IBatchRepository } from "../../../batch/domain/repositories/batch.repository";
import { IStudentRepository } from "../../../student/domain/repositories/student.repository";

import { BatchStatus } from "../../../batch/domain/enums/batch-status.enum";
import { StudentStatus } from "../../../student/domain/enums/student-status.enum";

import { EntityNotFoundError } from "../../../../shared/errors/entity-not-found.error";

import { AttendanceInactiveBatchError } from "../errors/attendance-inactive-batch.error";
import { UnauthorizedBatchAccessError } from "../errors/unauthorized-batch-access.error";
import { FutureAttendanceDateError } from "../errors/future-attendance-date.error";
import { InvalidAttendanceDateError } from "../errors/invalid-attendance-date.error";
import { IStudentParentRepository } from "../../../student-parent/domain/repositories/student-parent.repository";
import { INotificationService } from "../../../notification/application/services/notification.service.interface";
import { NotificationType } from "../../../notification/domain/enums/notification-type.enum";

export class UpdateAttendanceUseCase implements IUpdateAttendanceUseCase {
  constructor(
    private readonly _attendanceRepository: IAttendanceRepository,
    private readonly _teacherRepository: ITeacherRepository,
    private readonly _batchRepository: IBatchRepository,
    private readonly _studentRepository: IStudentRepository,
    private readonly _studentParentRepository: IStudentParentRepository,
    private readonly _notificationService: INotificationService,
  ) {}

  async execute(
    request: UpdateAttendanceRequest,
    userId: string,
  ): Promise<UpdateAttendanceResponse> {
    const teacher = await this._teacherRepository.findByUserId(userId);

    if (!teacher) {
      throw new EntityNotFoundError("Teacher");
    }

    const batch = await this._batchRepository.findById(request.batchId);

    if (!batch) {
      throw new EntityNotFoundError("Batch");
    }

    if (batch.status !== BatchStatus.ACTIVE) {
      throw new AttendanceInactiveBatchError();
    }

    if (!batch.classTeacherId || batch.classTeacherId !== teacher.id) {
      throw new UnauthorizedBatchAccessError();
    }

    const datePattern = /^\d{4}-\d{2}-\d{2}$/;

    if (!datePattern.test(request.date)) {
      throw new InvalidAttendanceDateError();
    }

    const attendanceDate = new Date(`${request.date}T00:00:00.000Z`);

    if (
      Number.isNaN(attendanceDate.getTime()) ||
      attendanceDate.toISOString().slice(0, 10) !== request.date
    ) {
      throw new InvalidAttendanceDateError();
    }

    const todayKey = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    if (request.date > todayKey) {
      throw new FutureAttendanceDateError();
    }

    const student = await this._studentRepository.findById(request.studentId);

    if (!student) {
      throw new EntityNotFoundError("Student");
    }

    if (student.status !== StudentStatus.ACTIVE || student.batchId !== batch.id) {
      throw new EntityNotFoundError("Student in batch");
    }

    const attendance = await this._attendanceRepository.findByStudentAndDate(
      student.id,
      attendanceDate,
    );

    if (!attendance || attendance.batchId !== batch.id) {
      throw new EntityNotFoundError("Attendance");
    }

    const previousStatus = attendance.status;

    const now = new Date();

    const updatedAttendance = await this._attendanceRepository.update({
      ...attendance,
      status: request.status,
      remarks: request.remarks !== undefined ? request.remarks.trim() : attendance.remarks,
      updatedBy: userId,
      updatedAt: now,
    });

    if (previousStatus !== updatedAttendance.status) {
      try {
        const parentRelationships = await this._studentParentRepository.findActiveByStudentIds([
          updatedAttendance.studentId,
        ]);

        const studentName = `${student.firstName} ${student.lastName}`;

        const formattedPreviousStatus =
          previousStatus.charAt(0) + previousStatus.slice(1).toLowerCase();

        const formattedNewStatus =
          updatedAttendance.status.charAt(0) + updatedAttendance.status.slice(1).toLowerCase();

        const dateKey = updatedAttendance.date.toISOString().slice(0, 10);

        const notificationResults = await Promise.allSettled(
          parentRelationships.map((relationship) =>
            this._notificationService.createNotification({
              userId: relationship.parentUserId,
              title: "Attendance Updated",
              message: `${studentName}'s attendance for ${dateKey} has been updated from ${formattedPreviousStatus} to ${formattedNewStatus}.`,
              type: NotificationType.ATTENDANCE,
              referenceId: updatedAttendance.id,
              referenceType: "ATTENDANCE",
              studentId: updatedAttendance.studentId,
            }),
          ),
        );

        notificationResults.forEach((result) => {
          if (result.status === "rejected") {
            console.error("Failed to create attendance update notification:", result.reason);
          }
        });
      } catch (error) {
        console.error("Failed to process attendance update notifications:", error);
      }
    }

    return {
      attendanceId: updatedAttendance.id,
      studentId: updatedAttendance.studentId,
      batchId: updatedAttendance.batchId,
      date: updatedAttendance.date.toISOString().slice(0, 10),
      status: updatedAttendance.status,
      remarks: updatedAttendance.remarks,
      updatedBy: updatedAttendance.updatedBy!,
      updatedAt: updatedAttendance.updatedAt ?? now,
    };
  }
}
