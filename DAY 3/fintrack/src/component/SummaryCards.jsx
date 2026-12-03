import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
} from "lucide-react";

function SummaryCards() {
  return (
    <div className="grid grid-cols-4 gap-5 mb-8">

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <Wallet size={18} />
            Total Balance
          </CardTitle>
        </CardHeader>

        <CardContent>
          <h2 className="text-2xl font-bold">
            ₹25,000
          </h2>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <TrendingUp size={18} />
            Income
          </CardTitle>
        </CardHeader>

        <CardContent>
          <h2 className="text-2xl font-bold text-green-600">
            ₹40,000
          </h2>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <TrendingDown size={18} />
            Expenses
          </CardTitle>
        </CardHeader>

        <CardContent>
          <h2 className="text-2xl font-bold text-red-500">
            ₹15,000
          </h2>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <PiggyBank size={18} />
            Savings
          </CardTitle>
        </CardHeader>

        <CardContent>
          <h2 className="text-2xl font-bold text-indigo-600">
            ₹10,000
          </h2>
        </CardContent>
      </Card>

    </div>
  );
}

export default SummaryCards;