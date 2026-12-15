export interface Ticket {
  id: number;
  employeeName: string;
  employeeCode: string;
  position: string;
  title: string; // Updated from subject
  description: string;
  priority: string;
  createdBy: number;
  createdDate: string;
  assignedTo: number;
}
