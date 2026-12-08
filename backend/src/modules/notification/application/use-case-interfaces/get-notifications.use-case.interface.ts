import { GetNotificationsRequest } from "../dtos/get-notifications.request";
import { GetNotificationsResponse } from "../dtos/get-notifications.response";

export interface IGetNotificationsUseCase {
  execute(
    request: GetNotificationsRequest,
    userId: string,
  ): Promise<GetNotificationsResponse>;
}