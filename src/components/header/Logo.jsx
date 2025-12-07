import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Building2 } from 'lucide-react';

export default function Logo() {
  return (
    
    <Link to={createPageUrl('Home')} className="flex items-center gap-2 group">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center shadow-orange-shine group-hover:shadow-orange-shine-lg transition-all">
        <Building2 className="w-5 h-5 text-foreground" />
      </div>
      <div className="hidden sm:block">
        <span className="text-lg font-bold text-foreground tracking-tight">My Industry</span>
        <span className="text-lg font-bold text-primary tracking-tight"> House</span>
      </div>
    </Link>
  );
}