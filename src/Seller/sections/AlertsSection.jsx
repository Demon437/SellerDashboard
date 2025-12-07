import React from 'react';
import { Bell, Users, Gavel, AlertTriangle, Info, CheckCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { base44 } from '@/api/base44Client';

const alertIcons = {
  lead: Users,
  bid: Gavel,
  plan: AlertTriangle,
  system: Info,
};

const alertColors = {
  lead: 'bg-indigo-100 text-indigo-600',
  bid: 'bg-violet-100 text-violet-600',
  plan: 'bg-amber-100 text-amber-600',
  system: 'bg-gray-100 text-gray-600',
};

export default function AlertsSection({ alerts = [], setAlerts = () => { } }) {
  const markAsRead = async (alertId) => {
    try {
      await base44.entities.Alert.update(alertId, { is_read: true });
      setAlerts(alerts.map(a => a.id === alertId ? { ...a, is_read: true } : a));
    } catch (error) {
      console.error('Error marking alert as read:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      const unreadAlerts = alerts.filter(a => !a.is_read);
      await Promise.all(unreadAlerts.map(a => base44.entities.Alert.update(a.id, { is_read: true })));
      setAlerts(alerts.map(a => ({ ...a, is_read: true })));
    } catch (error) {
      console.error('Error marking all as read:', error);
    }
  };

  const deleteAlert = async (alertId) => {
    try {
      await base44.entities.Alert.delete(alertId);
      setAlerts(alerts.filter(a => a.id !== alertId));
    } catch (error) {
      console.error('Error deleting alert:', error);
    }
  };

  const unreadCount = alerts.filter(a => !a.is_read).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Alerts</h1>
          <p className="text-slate-500 mt-1">
            {unreadCount > 0 ? `You have ${unreadCount} unread notifications` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" onClick={markAllAsRead}>
            <CheckCircle className="w-4 h-4 mr-2" />
            Mark All as Read
          </Button>
        )}
      </div>

      {alerts.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Bell className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900">No notifications</h3>
            <p className="text-slate-500 mt-1">You'll see alerts here when there's activity</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {alerts.map((alert) => {
            const Icon = alertIcons[alert.type] || Info;

            return (
              <Card
                key={alert.id}
                className={`transition-all ${alert.is_read ? 'bg-gray-50' : 'bg-white border-l-4 border-l-indigo-500'}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${alertColors[alert.type]}`}>
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className={`font-medium ${alert.is_read ? 'text-slate-600' : 'text-slate-900'}`}>
                            {alert.title}
                          </h3>
                          <p className="text-sm text-slate-500 mt-1">{alert.message}</p>
                          <p className="text-xs text-slate-400 mt-2">
                            {alert.created_date ? format(new Date(alert.created_date), 'MMM d, yyyy h:mm a') : ''}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <Badge className={alertColors[alert.type]}>
                            {alert.type}
                          </Badge>
                          {!alert.is_read && (
                            <Button variant="ghost" size="sm" onClick={() => markAsRead(alert.id)}>
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                          )}
                          <Button variant="ghost" size="sm" className="text-slate-400" onClick={() => deleteAlert(alert.id)}>
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}