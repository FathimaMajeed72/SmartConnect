import { Router } from "express";

import authRoutes from "../../modules/auth/presentation/routes/auth.routes";
import adminRoutes from "../../modules/admin/presentation/routes/admin.routes";
import classRoutes from "../../modules/class/presentation/routes/class.routes";
import subjectRoutes from "../../modules/subject/presentation/routes/subject.routes";
import batchRoutes from "../../modules/batch/presentation/routes/batch.routes";
import studentRoutes from "../../modules/student/presentation/routes/student.routes";
import studentParentRoutes  from "../../modules/student-parent/presentation/routes/student-parent.routes";
import { HttpStatusCode } from "../../shared/enums/http-status-code.enum";
import adminAttendanceRoutes from "../../modules/attendance/presentation/routes/admin-attendance.routes";
import teacherAttendanceRoutes  from "../../modules/attendance/presentation/routes/teacher-attendance.routes";
import parentStudentRoutes from "../../modules/student-parent/presentation/routes/parent-student.routes";
import parentAttendanceRoutes from "../../modules/attendance/presentation/routes/parent-attendance.routes";
import notificationRoutes from "../../modules/notification/presentation/routes/notification.routes";


const router = Router();

router.get("/", (_req, res) => {
  res.status(HttpStatusCode.OK).json({
    success: true,
    message: "SmartConnect API is running",
  });
});

router.use("/auth", authRoutes);
router.use("/admin", adminRoutes);
router.use("/admin/classes", batchRoutes);
router.use("/admin/classes", classRoutes);
router.use("/admin/subjects", subjectRoutes);
router.use("/admin/students", studentRoutes);
router.use("/admin/students", studentParentRoutes);

router.use("/admin/attendance", adminAttendanceRoutes);
router.use("/teacher/attendance", teacherAttendanceRoutes);
router.use("/parent/attendance", parentAttendanceRoutes);

router.use("/parent/student-parents", parentStudentRoutes);

router.use("/notifications", notificationRoutes);

export default router;