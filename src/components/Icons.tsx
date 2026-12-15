import React from 'react';
import {
  BookOpen,
  Clapperboard,
  ClipboardCheck,
  Compass,
  Feather,
  FileText,
  GitBranch,
  Globe,
  History,
  Image as ImageIcon,
  Landmark,
  Mail,
  Megaphone,
  Mic,
  Newspaper,
  Scale,
  ScrollText,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  Theater,
  Users,
  Video,
} from 'lucide-react';

export function DynamicIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case 'Compass':
      return <Compass className={className} />;
    case 'Search':
      return <Search className={className} />;
    case 'GitBranch':
      return <GitBranch className={className} />;
    case 'Feather':
      return <Feather className={className} />;
    case 'SlidersHorizontal':
      return <SlidersHorizontal className={className} />;
    case 'Image':
      return <ImageIcon className={className} />;
    case 'BookOpen':
      return <BookOpen className={className} />;
    case 'Globe':
      return <Globe className={className} />;
    case 'Video':
      return <Video className={className} />;
    case 'Megaphone':
      return <Megaphone className={className} />;
    case 'Mic':
      return <Mic className={className} />;
    case 'Newspaper':
      return <Newspaper className={className} />;
    case 'Landmark':
      return <Landmark className={className} />;
    case 'Scale':
      return <Scale className={className} />;
    case 'Send':
      return <Send className={className} />;
    case 'FileText':
      return <FileText className={className} />;
    case 'Mail':
      return <Mail className={className} />;
    case 'ClipboardCheck':
      return <ClipboardCheck className={className} />;
    case 'Users':
      return <Users className={className} />;
    case 'Theater':
      return <Theater className={className} />;
    case 'History':
      return <History className={className} />;
    case 'ScrollText':
      return <ScrollText className={className} />;
    case 'Clapperboard':
      return <Clapperboard className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}
