import React, { useState } from 'react';
import { Search, Camera } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function SearchBar() {
  const [query, setQuery] = useState('');

  return (
    <div className="flex-1 max-w-2xl mx-4">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground" />
        <Input
          type="text"
          placeholder="Search products, suppliers, services…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-12 pr-14 py-3 h-12 rounded-xl border-border bg-background focus:bg-background focus:border-primary focus:ring-primary/20 text-base transition-all"
        />
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-2 top-1/2 -translate-y-1/2 text-foreground hover:text-primary hover:bg-accent rounded-lg"
        >
          <Camera className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}