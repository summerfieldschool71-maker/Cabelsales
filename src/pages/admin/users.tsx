import { useState, useRef } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { AdminUser, UserRole, UserStatus, usersData } from '@/data/adminData';
import { Search, Plus, Pencil, Trash2, Eye, EyeOff, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const STORAGE_KEY = 'cablesale_employees';

const DESIGNATIONS = ['Manager', 'Sales Staff', 'Warehouse Staff', 'Delivery', 'Accountant', 'Support', 'IT Staff'];

const ROLE_STYLES: Record<UserRole, string> = {
  admin: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  employee: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
};

const STATUS_STYLES: Record<UserStatus, string> = {
  active: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  inactive: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
};

type ModalMode = 'add' | 'edit' | null;

const emptyForm = {
  name: '', email: '', phone: '', password: '', designation: 'Sales Staff',
  role: 'employee' as UserRole, status: 'active' as UserStatus,
};

function loadEmployees(): AdminUser[] {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    return s ? JSON.parse(s) : usersData;
  } catch { return usersData; }
}

function saveEmployees(data: AdminUser[]) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch { /* ignore */ }
}

export default function AdminUsers() {
  const [employees, setEmployees] = useState<AdminUser[]>(loadEmployees);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [modal, setModal] = useState<ModalMode>(null);
  const [selected, setSelected] = useState<AdminUser | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [showPassword, setShowPassword] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminUser | null>(null);

  const filtered = employees.filter(u => {
    const q = search.toLowerCase();
    return (
      (u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.designation.toLowerCase().includes(q)) &&
      (roleFilter === 'all' || u.role === roleFilter)
    );
  });

  const updateAndSave = (next: AdminUser[]) => {
    setEmployees(next);
    saveEmployees(next);
  };

  const openAdd = () => {
    setForm(emptyForm);
    setShowPassword(false);
    setSelected(null);
    setModal('add');
  };

  const openEdit = (u: AdminUser) => {
    setForm({ name: u.name, email: u.email, phone: u.phone, password: '', designation: u.designation, role: u.role, status: u.status });
    setShowPassword(false);
    setSelected(u);
    setModal('edit');
  };

  const handleSave = () => {
    if (!form.name.trim()) { toast.error('Full name is required.'); return; }
    if (!form.email.trim()) { toast.error('Email is required.'); return; }
    if (modal === 'add' && !form.password) { toast.error('Password is required for new employees.'); return; }
    if (form.password && form.password.length < 6) { toast.error('Password must be at least 6 characters.'); return; }

    if (modal === 'add') {
      const newUser: AdminUser = {
        id: `U${String(Date.now()).slice(-4)}`,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || '—',
        designation: form.designation,
        role: form.role,
        status: form.status,
        joined: new Date().toISOString().slice(0, 10),
        avatar: form.name.trim().split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
      };
      const next = [newUser, ...employees];
      updateAndSave(next);
      toast.success(`${form.name} added successfully.`);
    } else if (modal === 'edit' && selected) {
      const next = employees.map(u => u.id === selected.id
        ? {
            ...u,
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim() || '—',
            designation: form.designation,
            role: form.role,
            status: form.status,
            avatar: form.name.trim().split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
          }
        : u
      );
      updateAndSave(next);
      toast.success(`${form.name} updated.`);
    }
    setModal(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    const next = employees.filter(u => u.id !== deleteTarget.id);
    updateAndSave(next);
    toast.success(`${deleteTarget.name} removed.`);
    setDeleteTarget(null);
  };

  const stats = {
    total: employees.length,
    active: employees.filter(e => e.status === 'active').length,
    admins: employees.filter(e => e.role === 'admin').length,
  };

  return (
    <AdminLayout>
      <div className="space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Employees</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              {stats.total} total · {stats.active} active · {stats.admins} admins
            </p>
          </div>
          <Button onClick={openAdd} className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
            <Plus className="w-4 h-4" /> Add Employee
          </Button>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by name, email or designation..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-9 h-9 text-sm bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
              />
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="h-9 w-36 text-sm bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All roles</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="employee">Employee</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                  <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 px-4 py-3">Employee</th>
                  <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 px-4 py-3 hidden sm:table-cell">Phone</th>
                  <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 px-4 py-3 hidden md:table-cell">Designation</th>
                  <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 px-4 py-3 hidden sm:table-cell">Role</th>
                  <th className="text-left text-xs font-semibold text-gray-500 dark:text-gray-400 px-4 py-3 hidden md:table-cell">Status</th>
                  <th className="text-right text-xs font-semibold text-gray-500 dark:text-gray-400 px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-14 text-center">
                      <Users className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-500 dark:text-gray-400">No employees found</p>
                    </td>
                  </tr>
                ) : filtered.map(user => (
                  <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-9 h-9 flex-shrink-0">
                          <AvatarFallback className={cn('text-xs font-semibold', user.role === 'admin' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300' : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300')}>
                            {user.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{user.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400 hidden sm:table-cell">{user.phone}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400 hidden md:table-cell">{user.designation}</td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span className={cn('inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium capitalize', ROLE_STYLES[user.role])}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className={cn('inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium', STATUS_STYLES[user.status])}>
                        <span className={cn('w-1.5 h-1.5 rounded-full', user.status === 'active' ? 'bg-green-500' : 'bg-gray-400')} />
                        {user.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" className="w-8 h-8 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400" onClick={() => openEdit(user)}>
                          <Pencil className="w-3.5 h-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="w-8 h-8 text-gray-500 hover:text-red-600 dark:hover:text-red-400" onClick={() => setDeleteTarget(user)}>
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Dialog open={modal !== null} onOpenChange={() => setModal(null)}>
        <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{modal === 'add' ? 'Add New Employee' : 'Edit Employee'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label>Full Name <span className="text-red-500">*</span></Label>
              <Input
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                placeholder="e.g. John Smith"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Email Address <span className="text-red-500">*</span></Label>
              <Input
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                placeholder="john@cablesale.com"
                type="email"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Phone Number</Label>
              <Input
                value={form.phone}
                onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                placeholder="+1 555-0000"
                type="tel"
              />
            </div>
            <div className="space-y-1.5">
              <Label>
                Password{' '}
                {modal === 'add' ? <span className="text-red-500">*</span> : <span className="text-xs text-gray-400 font-normal">(leave blank to keep unchanged)</span>}
              </Label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  placeholder={modal === 'add' ? 'Min. 6 characters' : 'New password (optional)'}
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Designation</Label>
              <Select value={form.designation} onValueChange={v => setForm(f => ({ ...f, designation: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {DESIGNATIONS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Role</Label>
                <Select value={form.role} onValueChange={(v: UserRole) => setForm(f => ({ ...f, role: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="employee">Employee</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Status</Label>
                <Select value={form.status} onValueChange={(v: UserStatus) => setForm(f => ({ ...f, status: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setModal(null)}>Cancel</Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleSave}>
              {modal === 'add' ? 'Add Employee' : 'Save Changes'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={deleteTarget !== null} onOpenChange={() => setDeleteTarget(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Remove Employee</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-gray-600 dark:text-gray-400 py-2">
            Remove <strong>{deleteTarget?.name}</strong> from the system? This cannot be undone.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>Remove</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
