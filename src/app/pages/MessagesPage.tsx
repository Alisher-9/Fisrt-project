import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import { Search, Star, Trash2, Reply, Mail, MailOpen } from 'lucide-react';
import { messages as initialMessages } from '../data/mockData';
import { toast } from 'sonner';

export function MessagesPage() {
  const [messages, setMessages] = useState(initialMessages);
  const [selectedMessage, setSelectedMessage] = useState(messages[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [replyText, setReplyText] = useState('');

  const filteredMessages = messages.filter(msg =>
    msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    msg.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    msg.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const unreadCount = messages.filter(m => !m.read).length;

  const toggleStar = (id: number) => {
    setMessages(prev => prev.map(msg =>
      msg.id === id ? { ...msg, starred: !msg.starred } : msg
    ));
    if (selectedMessage?.id === id) {
      setSelectedMessage(prev => prev ? { ...prev, starred: !prev.starred } : null);
    }
    toast.success('Message updated');
  };

  const toggleRead = (id: number) => {
    setMessages(prev => prev.map(msg =>
      msg.id === id ? { ...msg, read: !msg.read } : msg
    ));
    if (selectedMessage?.id === id) {
      setSelectedMessage(prev => prev ? { ...prev, read: !prev.read } : null);
    }
    toast.success('Message marked as ' + (selectedMessage?.read ? 'unread' : 'read'));
  };

  const deleteMessage = (id: number) => {
    setMessages(prev => prev.filter(msg => msg.id !== id));
    if (selectedMessage?.id === id) {
      setSelectedMessage(messages[0]);
    }
    toast.success('Message deleted');
  };

  const handleReply = () => {
    if (!replyText.trim()) return;
    toast.success('Reply sent successfully!');
    setReplyText('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Messages</h1>
          <p className="text-muted-foreground">
            You have {unreadCount} unread message{unreadCount !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Messages Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-16rem)]">
        {/* Message List */}
        <Card className="lg:col-span-1 p-0 overflow-hidden flex flex-col">
          {/* Search */}
          <div className="p-4 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input
                placeholder="Search messages..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Message Items */}
          <div className="flex-1 overflow-y-auto">
            {filteredMessages.map((message) => (
              <button
                key={message.id}
                onClick={() => setSelectedMessage(message)}
                className={`w-full p-4 border-b border-border text-left transition-colors ${
                  selectedMessage?.id === message.id
                    ? 'bg-accent'
                    : 'hover:bg-accent/50'
                } ${!message.read ? 'bg-blue-50/50 dark:bg-blue-950/20' : ''}`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {!message.read && (
                      <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                    )}
                    <span className="font-medium truncate">{message.name}</span>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {message.starred && (
                      <Star size={14} className="text-yellow-500 fill-yellow-500" />
                    )}
                    <span className="text-xs text-muted-foreground">{message.time}</span>
                  </div>
                </div>
                <p className="text-sm font-medium mb-1 truncate">{message.subject}</p>
                <p className="text-sm text-muted-foreground truncate">{message.message}</p>
              </button>
            ))}
          </div>
        </Card>

        {/* Message Detail */}
        {selectedMessage && (
          <Card className="lg:col-span-2 p-0 overflow-hidden flex flex-col">
            {/* Header */}
            <div className="p-6 border-b border-border">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl font-bold mb-2">{selectedMessage.subject}</h2>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{selectedMessage.name}</span>
                    <span>•</span>
                    <span>{selectedMessage.email}</span>
                  </div>
                </div>
                <Badge variant={selectedMessage.read ? 'secondary' : 'default'}>
                  {selectedMessage.read ? 'Read' : 'Unread'}
                </Badge>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleRead(selectedMessage.id)}
                >
                  {selectedMessage.read ? <Mail size={16} /> : <MailOpen size={16} />}
                  <span className="ml-2">{selectedMessage.read ? 'Mark Unread' : 'Mark Read'}</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleStar(selectedMessage.id)}
                >
                  <Star 
                    size={16} 
                    className={selectedMessage.starred ? 'fill-yellow-500 text-yellow-500' : ''} 
                  />
                  <span className="ml-2">{selectedMessage.starred ? 'Unstar' : 'Star'}</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => deleteMessage(selectedMessage.id)}
                  className="text-destructive hover:bg-destructive hover:text-destructive-foreground"
                >
                  <Trash2 size={16} />
                  <span className="ml-2">Delete</span>
                </Button>
              </div>
            </div>

            {/* Message Body */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-sm text-muted-foreground mb-2">{selectedMessage.date} at {selectedMessage.time}</p>
                <p className="whitespace-pre-wrap">{selectedMessage.message}</p>
              </div>
            </div>

            {/* Reply Section */}
            <div className="p-6 border-t border-border bg-muted/30">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Reply size={16} />
                  <span>Reply to {selectedMessage.name}</span>
                </div>
                <Textarea
                  placeholder="Type your reply..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="min-h-24"
                />
                <div className="flex justify-end gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setReplyText('')}
                  >
                    Cancel
                  </Button>
                  <Button 
                    size="sm"
                    onClick={handleReply}
                  >
                    <Reply size={16} />
                    <span className="ml-2">Send Reply</span>
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
