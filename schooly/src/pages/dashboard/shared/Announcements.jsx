import { useState } from 'react';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import { Tabs } from '../../../components/Misc';
import { DB } from '../../../data/db';
import { SECTION_LABELS } from '../../../data/resultConfig';
import { useAuth } from '../../../context/AuthContext';

const TYPE_META = {
  event: { cls: 'bg-blue-light text-blue', icon: 'calendar-star' },
  notice: { cls: 'bg-amber-light text-amber', icon: 'exclamation-circle' },
  news: { cls: 'bg-green-light text-green', icon: 'newspaper' },
  circular: { cls: 'bg-purple-light text-purple', icon: 'file-alt' },
};

export default function Announcements({ filter = 'all' }) {
  const { user } = useAuth();
  const [tab, setTab] = useState(filter === 'notices' ? 'notice' : 'all');
  const sectionScoped = user?.section ? DB.announcements.filter((a) => !a.section || a.section === 'both' || a.section === user.section) : DB.announcements;
  const filtered = tab === 'all' ? sectionScoped : sectionScoped.filter((a) => a.type === tab);

  return (
    <div>
      <PageHeader title="Announcements" subtitle={user?.section ? `News, events, notices and circulars — ${SECTION_LABELS[user.section]}` : 'News, events, notices and circulars'} action={<Button icon="plus">New Announcement</Button>} />
      <Tabs
        tabs={[{ value: 'all', label: 'All' }, { value: 'event', label: 'Events' }, { value: 'notice', label: 'Notices' }, { value: 'news', label: 'News' }, { value: 'circular', label: 'Circulars' }]}
        active={tab}
        onChange={setTab}
      />
      <div className="space-y-4">
        {filtered.map((a) => (
          <Card key={a.id} className="flex items-start gap-4">
            <div className={`w-11 h-11 rounded-lg flex items-center justify-center text-lg flex-shrink-0 ${TYPE_META[a.type]?.cls || 'bg-gray-100 text-gray-600'}`}>
              <i className={`fas fa-${TYPE_META[a.type]?.icon || 'bullhorn'}`}></i>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-bold text-gray-800">{a.title}</h3>
                {a.pinned && <Badge color="amber">Pinned</Badge>}
              </div>
              <p className="text-sm text-gray-500 mt-1.5">{a.body}</p>
              <div className="flex items-center gap-3 text-xs text-gray-400 mt-2.5">
                <span>{a.date}</span><span>•</span><span>{a.author}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
