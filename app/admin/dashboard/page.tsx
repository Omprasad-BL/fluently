"use client";

import { useEffect, useState } from "react";
import { getDashboardStats } from "@/actions/admin-actions/dashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Label,
  Legend,
} from "recharts";
import { ClerkLoaded, ClerkLoading, UserButton } from "@clerk/nextjs";
import { BookOpen, Loader, Swords, Users } from "lucide-react";
import { SignedIn, SignedOut, SignInButton } from "@clerk/clerk-react";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const [stats, setStats] = useState<any>();

  useEffect(() => {
    async function fetchStats() {
      const data = await getDashboardStats();
      setStats(data);
    }
    fetchStats();
  }, []);

  if (!stats) return <p>Loading...</p>;
  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];
  return (
    <div>
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold mb-6">Analytics Dashboard</h1>
        <div>
          <ClerkLoading>
            <Loader className="h-5 w-5 text-muted-foreground animate-spin" />
          </ClerkLoading>
          <ClerkLoaded>
            <SignedIn>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
          </ClerkLoaded>
        </div>
      </div>

      {/* Top-level metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-500" />
              Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.users}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-green-500" />
              Active Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.activeUsers}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-green-500" />
              Courses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.courses}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            {/* <CardTitle>Total Challenges</CardTitle> */}
            <CardTitle className="flex items-center gap-2">
              <Swords className="w-5 h-5 text-blue-500" />
              Units
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.units}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            {/* <CardTitle>Total Challenges</CardTitle> */}
            <CardTitle className="flex items-center gap-2">
              <Swords className="w-5 h-5 text-blue-500" />
              Challenges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.challenges}</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Prime vs Normal Pie */}
        <Card>
          <CardHeader>
            <CardTitle>Prime vs Normal Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-[100%] text-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={stats.primeVsNormal}
                    dataKey="count"
                    nameKey="type"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    label={false} // remove numbers from slices
                  >
                    {stats.primeVsNormal.map((entry: any, index: number) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>

                  <Tooltip />

                  <Legend
                    verticalAlign="top"
                    align="right"
                    layout="vertical" // <-- stack legend items
                    iconType="circle"
                    formatter={(value, entry: any) => {
                      const item = stats.primeVsNormal.find(
                        (i: any) => i.type === value
                      );
                      return `${value} (${item.count})`; // name + count
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              {/* Label outside, below the chart */}
              <div className="mt-[10px] text-base font-bold">
                User Comparison
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Subscribers Line */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Subscribers</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stats.monthlySubs}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="month"
                  interval={0}
                  label={{
                    value: "Months",
                    position: "insideBottom",
                    offset: -5,
                  }}
                />
                <YAxis
                  dataKey="count"
                  allowDecimals={false}
                  label={{
                    value: "Subscribers Count",
                    angle: -90,
                    position: "insideLeft",
                    dy: 50, // adjust up/down until centered
                    style: { textAnchor: "middle" }, // makes sure it’s centered
                  }}
                  // here remove +5 and uncomment ticks to get dynamic x,y axis points
                  domain={[0, "dataMax + 5"]}
                  // ticks={Array.from(
                  //   {
                  //     length: (Math.max(...stats.monthlySubs.map((d:{ count: number }) => d.count)) || 0) + 1,
                  //   },
                  //   (_, i) => i
                  // )}
                />
                <Tooltip />
                <Bar dataKey="count" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Reports + Popular Courses */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* <Card className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg rounded-lg p-4 flex justify-between items-center">
          <div>
            <CardTitle>Total Reports By Users Past One year</CardTitle>
            <p className="text-3xl font-extrabold">{stats.reports}</p>
            <p className="text-sm text-white/80 mt-1 flex items-center gap-1">
              ▲ 12% from last week
            </p>
          </div>
          <div className="bg-white/20 p-3 rounded-full">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 10h4l3-8 4 16 3-8h4"
              />
            </svg>
          </div>
        </Card> */}
       <Card className="shadow-md rounded-xl p-6 flex items-center justify-start gap-6 bg-white">
  <div className="flex-1">
    <CardTitle className="text-gray-700">Total Reports (Past 1 Year)</CardTitle>
    <p className="text-4xl font-extrabold text-gray-900 mt-2">{stats.reports}</p>
    <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
      ▲ 12% from last week
    </p>
  </div>
  <div className="p-4 mr-6 rounded-full bg-indigo-100 flex items-center justify-center">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8 text-indigo-600"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 17h6m-6-4h6m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h7l5 5v11a2 2 0 01-2 2z"
      />
    </svg>
  </div>
</Card>


        <Card>
          <CardHeader>
            <CardTitle>Most Popular Courses</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={stats.popularCourses}
                margin={{ top: 20, right: 20, left: 20, bottom: 40 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="title"
                  label={{
                    value: "Languages",
                    position: "insideBottom",
                    offset: -5,
                  }}
                />
                <YAxis allowDecimals={false} domain={[0, "dataMax + 5"]} />
                <Tooltip />
                <Bar dataKey="users" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
