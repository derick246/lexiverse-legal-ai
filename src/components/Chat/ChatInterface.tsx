import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Mic, CheckCircle, XCircle } from "lucide-react";

const ChatInterface = () => {
  const [message, setMessage] = useState("");
  const [repeatBack, setRepeatBack] = useState<string | null>(null);

  const handleSend = () => {
    if (!message.trim()) return;
    setRepeatBack(`You want to ${message.toLowerCase()}. Is that correct?`);
  };

  return (
    <div className="h-full flex flex-col p-6">
      <div className="flex-1 space-y-4 mb-4 overflow-auto">
        {repeatBack && (
          <div className="glass-panel p-4 rounded-lg border-l-4 border-primary">
            <p className="text-sm font-medium mb-2">Let me confirm:</p>
            <p className="text-muted-foreground mb-4">{repeatBack}</p>
            <div className="flex gap-2">
              <Button size="sm" className="hover-glow">
                <CheckCircle className="w-4 h-4 mr-2" />
                Yes, that's right
              </Button>
              <Button size="sm" variant="outline">
                <XCircle className="w-4 h-4 mr-2" />
                Let me rephrase
              </Button>
            </div>
          </div>
        )}
      </div>

      <div className="glass-panel p-4 rounded-2xl">
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask Lexi anything about law..."
          className="glass-input resize-none mb-3"
          rows={3}
        />
        <div className="flex justify-between items-center">
          <Button variant="ghost" size="icon">
            <Mic className="w-5 h-5" />
          </Button>
          <Button onClick={handleSend} className="hover-glow">
            <Send className="w-4 h-4 mr-2" />
            Send
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
