
import { useState } from "react";
import Sidebar from "./component/Sidebar";
import Navbar from "./component/Navbar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function App() {
  const [balance, setBalance] = useState(25000);
  const [income, setIncome] = useState(40000);
  const [expenses, setExpenses] = useState(15000);

  const addIncome = () => {
    setBalance(balance + 1000);
    setIncome(income + 1000);
  };

  const addExpense = () => {
    if (balance >= 500) {
      setBalance(balance - 500);
      setExpenses(expenses + 500);
    } else {
      alert("Insufficient balance!");
    }
  };

  return (
    <div className="flex min-h-screen bg-purple-50">
      <Sidebar />

      <main className="flex-1 p-8">
        <Navbar />

        <div className="grid grid-cols-3 gap-5 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Total Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <h2 className="text-3xl font-bold text-purple-700">
                ₹{balance.toLocaleString("en-IN")}
              </h2>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Total Income</CardTitle>
            </CardHeader>
            <CardContent>
              <h2 className="text-3xl font-bold text-green-600">
                ₹{income.toLocaleString("en-IN")}
              </h2>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Total Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              <h2 className="text-3xl font-bold text-red-500">
                ₹{expenses.toLocaleString("en-IN")}
              </h2>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Manage Your Money</CardTitle>
          </CardHeader>

          <CardContent className="flex gap-4">
            <Button
              className="bg-green-600 hover:bg-green-700"
              onClick={addIncome}
            >
              + Add Income ₹1000
            </Button>

            <Button
              variant="destructive"
              onClick={addExpense}
            >
              - Add Expense ₹500
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

export default App;