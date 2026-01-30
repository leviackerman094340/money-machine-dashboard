'use client';

import { useState, useEffect } from 'react';
import { Card, CardBody, CardHeader, Progress, Tabs, Tab, Chip, Divider } from '@heroui/react';
import { DollarSign, TrendingUp, Users, FileText, Folder, ExternalLink, Target, Zap } from 'lucide-react';

interface DashboardData {
  goal: { target: number; current: number; currency: string };
  affiliates: { name: string; commission: string; status: string; link: string }[];
  revenue: { date: string; source: string; amount: number }[];
  content: { date: string; platform: string; title: string; views: number }[];
  subscribers: number;
  opportunities: { name: string; potential: string; priority: string }[];
  projectStructure: Record<string, { files: string[]; description: string }>;
  lastUpdated: string;
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetch('/data.json')
      .then(res => res.json())
      .then(setData)
      .catch(console.error);
  }, []);

  if (!data) return <div className="p-8 text-center text-gray-400">Loading...</div>;

  const progressPercent = Math.min((data.goal.current / data.goal.target) * 100, 100);

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-6xl mx-auto">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">💰 Money Machine Dashboard</h1>
        <p className="text-gray-400">Goal: ${data.goal.target.toLocaleString()}/month</p>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card className="bg-zinc-900 border border-zinc-800">
          <CardBody className="text-center">
            <DollarSign className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-white">${data.goal.current.toLocaleString()}</p>
            <p className="text-gray-400 text-sm">Current Revenue</p>
          </CardBody>
        </Card>
        
        <Card className="bg-zinc-900 border border-zinc-800">
          <CardBody className="text-center">
            <Target className="w-8 h-8 text-orange-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-white">{progressPercent.toFixed(1)}%</p>
            <p className="text-gray-400 text-sm">Goal Progress</p>
          </CardBody>
        </Card>
        
        <Card className="bg-zinc-900 border border-zinc-800">
          <CardBody className="text-center">
            <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-white">{data.subscribers}</p>
            <p className="text-gray-400 text-sm">Subscribers</p>
          </CardBody>
        </Card>
        
        <Card className="bg-zinc-900 border border-zinc-800">
          <CardBody className="text-center">
            <FileText className="w-8 h-8 text-purple-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-white">{data.content.length}</p>
            <p className="text-gray-400 text-sm">Content Pieces</p>
          </CardBody>
        </Card>
      </div>

      {/* Progress Bar */}
      <Card className="bg-zinc-900 border border-zinc-800 mb-8">
        <CardBody>
          <div className="flex justify-between mb-2">
            <span className="text-gray-400">Monthly Goal Progress</span>
            <span className="text-white font-semibold">${data.goal.current} / ${data.goal.target}</span>
          </div>
          <Progress value={progressPercent} color="success" className="h-3" />
        </CardBody>
      </Card>

      {/* Main Tabs */}
      <Tabs 
        variant="underlined" 
        selectedKey={activeTab}
        onSelectionChange={(k) => setActiveTab(k as string)}
        classNames={{
          tabList: "gap-6 bg-zinc-900 rounded-lg p-1",
          cursor: "bg-zinc-700",
          tab: "px-4 h-12 text-gray-400 data-[selected=true]:text-white",
          panel: "p-0 mt-4"
        }}
      >
        {/* Overview Tab */}
        <Tab key="overview" title="Overview">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Opportunities */}
            <Card className="bg-zinc-900 border border-zinc-800">
              <CardHeader>
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-500" />
                  Opportunities
                </h3>
              </CardHeader>
              <CardBody>
                <div className="space-y-3">
                  {data.opportunities.map((opp, i) => (
                    <div key={i} className="flex justify-between items-center p-3 bg-zinc-800/50 rounded-lg">
                      <div>
                        <p className="text-white">{opp.name}</p>
                        <p className="text-gray-400 text-sm">{opp.potential}</p>
                      </div>
                      <Chip 
                        size="sm" 
                        color={opp.priority === 'high' ? 'danger' : 'warning'}
                        variant="flat"
                      >
                        {opp.priority}
                      </Chip>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>

            {/* Project Structure */}
            <Card className="bg-zinc-900 border border-zinc-800">
              <CardHeader>
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Folder className="w-5 h-5 text-blue-500" />
                  Project Structure
                </h3>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  {Object.entries(data.projectStructure).map(([name, info]) => (
                    <div key={name}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-orange-400 font-semibold">{name}/</span>
                      </div>
                      <p className="text-gray-400 text-sm mb-2 ml-4">{info.description}</p>
                      <div className="flex flex-wrap gap-1 ml-4">
                        {info.files.map((file, j) => (
                          <Chip key={j} size="sm" variant="flat" className="bg-zinc-800 text-gray-400">
                            {file}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>
        </Tab>

        {/* Affiliates Tab */}
        <Tab key="affiliates" title="Affiliates">
          <Card className="bg-zinc-900 border border-zinc-800">
            <CardBody>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.affiliates.map((aff, i) => (
                  <div key={i} className="p-4 bg-zinc-800/50 rounded-lg border border-zinc-700">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-lg font-semibold text-white">{aff.name}</h4>
                      <Chip 
                        size="sm" 
                        color={aff.status.includes('need') ? 'warning' : 'primary'}
                        variant="flat"
                      >
                        {aff.status}
                      </Chip>
                    </div>
                    <p className="text-green-400 text-sm mb-2">{aff.commission}</p>
                    {aff.link ? (
                      <a href={aff.link} target="_blank" rel="noopener noreferrer" 
                         className="text-blue-400 text-sm flex items-center gap-1 hover:underline">
                        Get Link <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <p className="text-gray-500 text-sm">Link pending</p>
                    )}
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </Tab>

        {/* Revenue Tab */}
        <Tab key="revenue" title="Revenue">
          <Card className="bg-zinc-900 border border-zinc-800">
            <CardHeader>
              <h3 className="text-lg font-semibold text-white">Revenue History</h3>
            </CardHeader>
            <CardBody>
              {data.revenue.length === 0 ? (
                <p className="text-gray-400 text-center py-8">No revenue yet. Keep grinding! 💪</p>
              ) : (
                <div className="space-y-2">
                  {data.revenue.map((r, i) => (
                    <div key={i} className="flex justify-between p-3 bg-zinc-800/50 rounded-lg">
                      <div>
                        <p className="text-white">{r.source}</p>
                        <p className="text-gray-400 text-sm">{r.date}</p>
                      </div>
                      <p className="text-green-400 font-semibold">${r.amount.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardBody>
          </Card>
        </Tab>

        {/* Content Tab */}
        <Tab key="content" title="Content">
          <Card className="bg-zinc-900 border border-zinc-800">
            <CardHeader>
              <h3 className="text-lg font-semibold text-white">Published Content</h3>
            </CardHeader>
            <CardBody>
              {data.content.length === 0 ? (
                <p className="text-gray-400 text-center py-8">No content published yet. Start creating! 🎯</p>
              ) : (
                <div className="space-y-2">
                  {data.content.map((c, i) => (
                    <div key={i} className="flex justify-between p-3 bg-zinc-800/50 rounded-lg">
                      <div>
                        <p className="text-white">{c.title}</p>
                        <p className="text-gray-400 text-sm">{c.platform} • {c.date}</p>
                      </div>
                      <p className="text-blue-400">{c.views.toLocaleString()} views</p>
                    </div>
                  ))}
                </div>
              )}
            </CardBody>
          </Card>
        </Tab>
      </Tabs>

      {/* Footer */}
      <div className="mt-8 text-center text-gray-500 text-sm">
        Last updated: {new Date(data.lastUpdated).toLocaleString()}
      </div>
    </div>
  );
}
