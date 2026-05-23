import { useEffect, useMemo, useState } from "react";
import DashboardSidebar from "../components/dashboard/DashboardSidebar";
import GoalsView from "../components/dashboard/GoalsView";
import MilestonesView from "../components/dashboard/MilestonesView";
import OverviewView from "../components/dashboard/OverviewView";
import TasksView from "../components/dashboard/TasksView";
import WeekView from "../components/dashboard/WeekView";
import {
  clearToken,
  createCategory,
  createMilestone,
  createTask,
  deleteTask,
  getToken,
  loadDashboard,
  rescheduleTask,
  setToken,
  updateTaskStatus,
} from "../lib/api";

const today = new Date().toISOString().slice(0, 10);

function readTokenFromUrl() {
  const url = new URL(window.location.href);
  const token = url.searchParams.get("token");
  if (token) {
    setToken(token);
    url.searchParams.delete("token");
    window.history.replaceState({}, "", url.pathname);
  }
}

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [signedIn, setSignedIn] = useState(Boolean(getToken()));
  const [activeView, setActiveView] = useState("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [busyTask, setBusyTask] = useState("");
  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    scheduled_date: today,
    deadline_time: "",
    estimated_minutes: "",
    category_id: "",
    milestone_id: "",
  });
  const [goalForm, setGoalForm] = useState({ title: "", goal_description: "", target_date: "" });
  const [categoryForm, setCategoryForm] = useState({ name: "", keyword: "", color_hex: "#10B981", icon: "✨" });

  const categories = data?.categories || [];
  const milestones = data?.milestones || [];

  const completion = useMemo(() => {
    const todaysTasks = data?.todaysTasks || [];
    if (!todaysTasks.length) return 0;
    return Math.round((todaysTasks.filter((task) => task.status === "done").length / todaysTasks.length) * 100);
  }, [data]);

  const tasks = data?.todaysTasks || [];

  async function refresh() {
    if (!getToken()) {
      setSignedIn(false);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    try {
      setData(await loadDashboard());
      setSignedIn(true);
    } catch (err) {
      clearToken();
      setSignedIn(false);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    readTokenFromUrl();
    const token = getToken();
    if (!token) {
      window.location.href = "/auth";
      return;
    }

    loadDashboard()
      .then((dashboard) => {
        setData(dashboard);
        setSignedIn(true);
        setError("");
      })
      .catch((err) => {
        clearToken();
        setSignedIn(false);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  function handleLogout() {
    clearToken();
    setData(null);
    setSignedIn(false);
  }

  async function handleCreateGoal(event) {
    event.preventDefault();
    try {
      await createMilestone(goalForm);
      setGoalForm({ title: "", goal_description: "", target_date: "" });
      await refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleCreateCategory(event) {
    event.preventDefault();
    try {
      await createCategory(categoryForm);
      setCategoryForm({ name: "", keyword: "", color_hex: "#10B981", icon: "✨" });
      await refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleCreateTask(event) {
    event.preventDefault();
    try {
      await createTask({
        ...taskForm,
        estimated_minutes: taskForm.estimated_minutes || null,
        deadline_time: taskForm.deadline_time || null,
        category_id: taskForm.category_id || null,
        milestone_id: taskForm.milestone_id || null,
      });
      setTaskForm({
        title: "",
        description: "",
        scheduled_date: today,
        deadline_time: "",
        estimated_minutes: "",
        category_id: "",
        milestone_id: "",
      });
      await refresh();
      setActiveView("tasks");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleStatus(task, status) {
    setBusyTask(task.id);
    try {
      await updateTaskStatus(task.id, status);
      await refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyTask("");
    }
  }

  async function handleReschedule(task) {
    const nextDate = window.prompt("Move this task to which date? Use YYYY-MM-DD", String(task.scheduled_date || today).slice(0, 10));
    if (!nextDate) return;

    setBusyTask(task.id);
    try {
      await rescheduleTask(task.id, { rescheduled_to: nextDate, reason: "Moved from dashboard" });
      await refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyTask("");
    }
  }

  async function handleDelete(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    setBusyTask(task.id);
    try {
      await deleteTask(task.id);
      await refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyTask("");
    }
  }

  if (!signedIn) {
    return null; // This should not happen as we redirect in useEffect
  }

  function renderView() {
    if (activeView === "tasks") {
      return (
        <TasksView
          taskForm={taskForm}
          categories={categories}
          milestones={milestones}
          tasks={tasks}
          upcomingTasks={data?.upcomingTasks || []}
          busyTask={busyTask}
          onTaskForm={setTaskForm}
          onCreateTask={handleCreateTask}
          onStatus={handleStatus}
          onReschedule={handleReschedule}
          onDelete={handleDelete}
        />
      );
    }

    if (activeView === "goals") {
      return <GoalsView goalForm={goalForm} milestones={milestones} onGoalForm={setGoalForm} onCreateGoal={handleCreateGoal} />;
    }

    if (activeView === "milestones") {
      return (
        <MilestonesView
          categoryForm={categoryForm}
          categories={categories}
          milestones={milestones}
          onCategoryForm={setCategoryForm}
          onCreateCategory={handleCreateCategory}
        />
      );
    }

    if (activeView === "week") {
      return <WeekView data={data} />;
    }

    return (
      <OverviewView
        data={data}
        tasks={tasks}
        completion={completion}
        busyTask={busyTask}
        onStatus={handleStatus}
        onReschedule={handleReschedule}
        onDelete={handleDelete}
      />
    );
  }

  return (
    <div className="app-shell min-h-screen" data-theme="dark">
      <div className="flex min-h-screen">
        <DashboardSidebar
          activeView={activeView}
          collapsed={sidebarCollapsed}
          user={data?.user}
          onView={setActiveView}
          onToggle={() => setSidebarCollapsed((value) => !value)}
          onLogout={handleLogout}
        />

        <main className="min-w-0 flex-1 px-5 py-8 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--primary)]">GoGoal files</p>
                <h1 className="text-3xl font-black text-[var(--text)] capitalize">{activeView}</h1>
              </div>
              <button onClick={() => window.history.back()} className="rounded-full border border-[var(--border)] px-4 py-2 font-black text-[var(--text)]">
                Back
              </button>
            </div>

            {error && (
              <div className="mb-6 rounded-3xl border border-amber-400/30 bg-amber-400/10 p-5">
                <p className="font-black text-[var(--warm)]">Needs attention</p>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{error}</p>
              </div>
            )}

            {loading ? <p className="py-20 text-center font-black text-[var(--muted)]">Loading your dashboard files...</p> : renderView()}
          </div>
        </main>
      </div>
    </div>
  );
}
