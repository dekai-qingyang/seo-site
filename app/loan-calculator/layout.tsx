import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Loan Calculator - Monthly Payments & Total Interest | LoanFormulas",
  description:
    "Calculate monthly loan payments, total interest, amortization schedules, and repayment costs with our free online loan calculator.",
};

export default function LoanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}