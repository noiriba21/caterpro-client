import {
  LayoutDashboard,
  Compass,
  CalendarCheck,
  User,
  UtensilsCrossed,
  ClipboardList,
  PartyPopper,
  Wallet,
  Users,
  ChefHat,
  Tag,
  Receipt,
} from "lucide-react";

export const roleLabel = {
  customer: "Customer",
  manager: "Catering Manager",
  admin: "Admin",
};

export const navByRole = {
  customer: [
    { href: "/dashboard/customer/payments", label: "Payment History", icon: Wallet },
    { href: "/dashboard/customer", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/customer/packages", label: "Explore Packages", icon: Compass },
    { href: "/dashboard/customer/bookings", label: "My Bookings", icon: CalendarCheck },
    { href: "/dashboard/customer/profile", label: "Profile", icon: User },
  ],
  manager: [
    { href: "/dashboard/manager", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/manager/packages", label: "Manage Packages", icon: UtensilsCrossed },
    { href: "/dashboard/manager/bookings", label: "Booking Requests", icon: ClipboardList },
    { href: "/dashboard/manager/events", label: "Confirmed Events", icon: PartyPopper },
    { href: "/dashboard/manager/payments", label: "Payments", icon: Wallet },
    { href: "/dashboard/manager/profile", label: "Profile", icon: User },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/admin/managers", label: "Catering Managers", icon: ChefHat },
    { href: "/dashboard/admin/customers", label: "Customers", icon: Users },
    { href: "/dashboard/admin/packages", label: "Packages", icon: UtensilsCrossed },
    { href: "/dashboard/admin/categories", label: "Categories", icon: Tag },
    { href: "/dashboard/admin/bookings", label: "All Bookings", icon: CalendarCheck },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: Receipt },
  ],
};