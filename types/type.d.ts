type AdminUserProp = {
  id: string;
  email: string;
  password: string;
};

type TicketProp = {
  name: string;
  email: string;
  subject: string;
  description: string;
  priority: "low" | "medium" | "high";
  status: "open" | "in_progress" | "resolved" | "closed";
};
