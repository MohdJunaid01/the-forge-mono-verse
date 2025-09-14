import { Heart, Copy, ExternalLink, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ComponentCardProps {
  title: string;
  category: string;
  author: string;
  likes: number;
  preview: React.ReactNode;
}

const ComponentCard = ({ title, category, author, likes, preview }: ComponentCardProps) => {
  return (
    <div className="component-card group">
      {/* Preview Area */}
      <div className="relative h-48 mb-4 rounded-lg bg-gradient-subtle overflow-hidden flex items-center justify-center">
        <div className="scale-75 group-hover:scale-85 transition-transform duration-300">
          {preview}
        </div>
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="flex space-x-2">
            <Button variant="secondary" size="icon" className="h-8 w-8 bg-background/90 hover:bg-background">
              <Copy className="h-4 w-4" />
            </Button>
            <Button variant="secondary" size="icon" className="h-8 w-8 bg-background/90 hover:bg-background">
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="space-y-3">
        {/* Category Badge */}
        <Badge variant="secondary" className="text-xs">
          {category}
        </Badge>

        {/* Title */}
        <h3 className="font-semibold text-sm line-clamp-1">{title}</h3>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <User className="h-3 w-3" />
            <span>{author}</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <Heart className="h-3 w-3" />
            <span>{likes}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComponentCard;