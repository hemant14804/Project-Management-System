 export const UserRolesEnum = {
  ADMIN : "admin",
  PROJECT_ADMIN : "project-admin",
  MEMBER : "MEMBER"
  } 

  export const AvailableUserRole = Object.values(UserRolesEnum)//here we are saving the arrays of UserRolesEnum

  export const TaskStatusEnum = {
    TODO : "todo",
    IN_PROGRESS : "in_progress",
    DONE : "done"
  }

  export const AvailableTaskStatuses = Object.values(TaskStatusEnum)