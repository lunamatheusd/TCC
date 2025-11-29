import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Gift, Scissors, MapPin } from 'lucide-react';
import './Sidebar.css';

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">AEM</div>
        <span className="sidebar-title">Amor Em Mechas</span>
      </div>

      <nav className="sidebar-nav">
        <ul className="sidebar-list">
        <SidebarItem icon={<Users size={20} />} label="Beneficiários" to="/beneficiarios" active />
        <SidebarItem icon={<Gift size={20} />} label="Doações" to="/doacoes" />
        <SidebarItem icon={<Scissors size={20} />} label="Perucas" to="/perucas" />
        <SidebarItem icon={<MapPin size={20} />} label="Pontos de Coleta" to="/pontocoleta" />
        </ul>
      </nav>
    </aside>
  );
}

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  to: string;
  active?: boolean;
}


function SidebarItem({ icon, label, active, to }: SidebarItemProps) {
  return (
    <li>
      <Link to={to} className={`sidebar-item-link ${active ? 'sidebar-item-active' : ''}`}>
        <span className={`sidebar-icon ${active ? 'sidebar-icon-active' : ''}`}>
          {icon}
        </span>
        <span className="sidebar-item-label">
          {label}
        </span>
      </Link>
    </li>
  );
}

