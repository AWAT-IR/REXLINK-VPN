import React, { useState, useEffect } from "react";
import { AdminHeader } from "./components/AdminHeader";
import { AdminSidebar } from "./components/AdminSidebar";
import { OverviewTab } from "./views/OverviewTab";
import { NodesTab } from "./views/NodesTab";
import { UsersTab } from "./views/UsersTab";
import { PlansTab } from "./views/PlansTab";
import { OrdersTab } from "./views/OrdersTab";
import { RoutingTab } from "./views/RoutingTab";
import { ProtocolsTab } from "./views/ProtocolsTab";
import { BroadcastTab } from "./views/BroadcastTab";
import { BackupTab } from "./views/BackupTab";
import { LogsTab } from "./views/LogsTab";
import { AddNodeModal } from "./components/AddNodeModal";
import { AddUserModal } from "./components/AddUserModal";
import { AdminActiveTab, AdminOverviewStats } from "./types";
import { AdminServerNode, UserProfile } from "../types";

interface AdminDashboardViewProps {
  theme: "light" | "dark";
  onToggleTheme: (newTheme: "light" | "dark") => void;
  onSwitchToClient: () => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  theme,
  onToggleTheme,
  onSwitchToClient
}) => {
  const isDark = theme === "dark";
  const [activeTab, setActiveTab] = useState<AdminActiveTab>("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // System state
  const [stats, setStats] = useState<AdminOverviewStats | null>(null);
  const [nodes, setNodes] = useState<AdminServerNode[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [pendingOrdersCount, setPendingOrdersCount] = useState(0);

  // Modals
  const [isAddNodeOpen, setIsAddNodeOpen] = useState(false);
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setIsLoading(true);
    try {
      // 1. Overview stats
      const statsRes = await fetch("/api/admin/overview");
      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData);
      }

      // 2. Nodes
      const nodesRes = await fetch("/api/admin/nodes");
      if (nodesRes.ok) {
        const nodesData = await nodesRes.json();
        if (nodesData.success && nodesData.nodes) {
          setNodes(nodesData.nodes);
        }
      }

      // 3. Users
      const usersRes = await fetch("/api/admin/users");
      if (usersRes.ok) {
        const usersData = await usersRes.json();
        if (usersData.success && usersData.users) {
          setUsers(usersData.users);
        }
      }

      // 4. Orders
      const ordersRes = await fetch("/api/admin/orders");
      if (ordersRes.ok) {
        const ordersData = await ordersRes.json();
        if (ordersData.success && ordersData.orders) {
          const pending = ordersData.orders.filter((o: any) => o.status === "PENDING").length;
          setPendingOrdersCount(pending);
        }
      }
    } catch (e) {
      console.error("Failed to load admin data", e);
    } finally {
      setIsLoading(false);
    }
  };

  const onlineNodesCount = nodes.filter((n) => n.status === "ONLINE").length;

  return (
    <div
      id="admin-management-console"
      className={`min-h-screen w-full flex flex-col font-sans transition-colors select-none ${
        isDark ? "bg-[#090614] text-slate-100" : "bg-[#F8FAFC] text-slate-800"
      }`}
      dir="rtl"
    >
      {/* Global Topbar */}
      <AdminHeader
        theme={theme}
        onToggleTheme={onToggleTheme}
        onSwitchToClient={onSwitchToClient}
        onRefreshData={fetchAllData}
        isLoading={isLoading}
        onlineCount={onlineNodesCount}
        totalNodes={nodes.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Body with Sidebar and Content Area */}
      <div className="flex-1 flex w-full">
        {/* Responsive Collapsible Sidebar */}
        <AdminSidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          theme={theme}
          stats={{
            nodesCount: nodes.length,
            usersCount: users.length,
            pendingOrdersCount
          }}
        />

        {/* Main Content Workspace */}
        <main className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto overflow-y-auto w-full">
          {activeTab === "overview" && (
            <OverviewTab
              stats={stats}
              nodes={nodes}
              usersCount={users.length}
              theme={theme}
              onNavigateTab={setActiveTab}
              onOpenAddNode={() => setIsAddNodeOpen(true)}
              onOpenAddUser={() => setIsAddUserOpen(true)}
              onRefresh={fetchAllData}
            />
          )}

          {activeTab === "nodes" && (
            <NodesTab
              nodes={nodes}
              theme={theme}
              onRefresh={fetchAllData}
              onOpenAddNode={() => setIsAddNodeOpen(true)}
            />
          )}

          {activeTab === "users" && (
            <UsersTab
              users={users}
              theme={theme}
              onRefresh={fetchAllData}
              onOpenAddUser={() => setIsAddUserOpen(true)}
            />
          )}

          {activeTab === "plans" && <PlansTab theme={theme} />}

          {activeTab === "orders" && <OrdersTab theme={theme} />}

          {activeTab === "routing" && <RoutingTab theme={theme} />}

          {activeTab === "protocols" && <ProtocolsTab theme={theme} />}

          {activeTab === "broadcast" && <BroadcastTab theme={theme} />}

          {activeTab === "backup" && (
            <BackupTab theme={theme} onRefresh={fetchAllData} />
          )}

          {activeTab === "logs" && <LogsTab theme={theme} />}
        </main>
      </div>

      {/* Add Server Node Modal */}
      <AddNodeModal
        isOpen={isAddNodeOpen}
        onClose={() => setIsAddNodeOpen(false)}
        onSuccess={fetchAllData}
        theme={theme}
      />

      {/* Add User Modal */}
      <AddUserModal
        isOpen={isAddUserOpen}
        onClose={() => setIsAddUserOpen(false)}
        onSuccess={fetchAllData}
        theme={theme}
      />
    </div>
  );
};
