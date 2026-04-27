import React, { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Send, Pin, Hash, Users2 } from "lucide-react";
import { toast } from "sonner";

const ChatRoom = ({ isAdmin = false }) => {
  const { websiteId } = useParams();
  const { messages, sendMessage, team, user } = useApp();
  const msgs = messages[websiteId] || [];
  const members = team[websiteId] || [];
  const [body, setBody] = useState("");
  const [pinned, setPinned] = useState([]);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs.length]);

  const send = (e) => {
    e.preventDefault();
    if (!body.trim()) return;
    sendMessage(websiteId, body.trim());
    setBody("");
  };

  const pin = (m) => {
    if (!isAdmin) return;
    setPinned(p => p.find(x=>x.msg_id===m.msg_id) ? p.filter(x=>x.msg_id!==m.msg_id) : [...p, m]);
    toast.success("Pinned");
  };

  return (
    <div data-testid="chat-room" className="h-[calc(100vh-160px)] min-h-[520px] flex gap-5">
      <div className="flex-1 card-soft rounded-2xl flex flex-col overflow-hidden">
        <div className="px-5 h-14 border-b border-neutral-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Hash className="h-4 w-4 text-emerald-600" />
            <h2 className="font-bold">Team room</h2>
            <Badge variant="secondary" className="bg-emerald-50 text-emerald-700"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse-dot" /> Live</Badge>
          </div>
          <span className="text-xs text-neutral-500">{members.length} members</span>
        </div>

        {pinned.length > 0 && (
          <div className="px-5 py-3 bg-amber-50 border-b border-amber-100 flex items-start gap-2">
            <Pin className="h-4 w-4 text-amber-700 mt-0.5" />
            <div className="text-sm">
              <p className="text-xs font-semibold text-amber-800">Pinned</p>
              {pinned.map(m => <p key={m.msg_id} className="text-neutral-700">{m.body}</p>)}
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-neutral-50/40">
          {msgs.length === 0 && (
            <div className="text-center py-16 text-neutral-400">No messages yet — say hi!</div>
          )}
          {msgs.map(m => {
            const mine = m.sender_id === (user?.user_id || "u_me");
            return (
              <div key={m.msg_id} data-testid={`msg-${m.msg_id}`} className={`flex gap-3 ${mine?"flex-row-reverse":""}`}>
                <Avatar className="h-8 w-8 shrink-0"><AvatarFallback className={mine?"bg-emerald-600 text-white text-xs":"bg-neutral-800 text-white text-xs"}>{m.sender_name.split(" ").map(s=>s[0]).join("").slice(0,2)}</AvatarFallback></Avatar>
                <div className={`max-w-[70%] ${mine?"text-right":""}`}>
                  <p className="text-xs text-neutral-500">{m.sender_name} · {m.ts}</p>
                  <div onClick={()=>pin(m)} className={`mt-1 rounded-2xl px-4 py-2.5 text-sm inline-block ${mine?"bg-emerald-600 text-white rounded-tr-sm":"bg-white border border-neutral-200 rounded-tl-sm"} ${isAdmin?"cursor-pointer":""}`}>
                    {m.body}
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={endRef} />
        </div>

        <form onSubmit={send} className="p-4 border-t border-neutral-100 flex gap-2 bg-white">
          <Input data-testid="chat-input" value={body} onChange={e=>setBody(e.target.value)} placeholder="Type a message…" className="h-11" />
          <Button type="submit" data-testid="chat-send" className="h-11 rounded-full bg-emerald-600 hover:bg-emerald-700 px-5"><Send className="h-4 w-4" /></Button>
        </form>
      </div>

      <aside className="hidden lg:flex w-64 card-soft rounded-2xl flex-col overflow-hidden">
        <div className="px-5 h-14 border-b border-neutral-100 flex items-center gap-2"><Users2 className="h-4 w-4 text-neutral-500" /><h3 className="font-bold">Members</h3></div>
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {members.map(m => (
            <div key={m.user_id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-neutral-50">
              <Avatar className="h-7 w-7"><AvatarFallback className="bg-emerald-600 text-white text-[10px]">{m.name.split(" ").map(s=>s[0]).join("").slice(0,2)}</AvatarFallback></Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{m.name}</p>
                <p className="text-xs text-neutral-500 capitalize">{m.role.replace("_"," ")}</p>
              </div>
              <span className={`h-2 w-2 rounded-full ${m.status==="active"?"bg-emerald-500":"bg-neutral-300"}`} />
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
};

const Chat = () => <ChatRoom isAdmin />;
export default Chat;
export { ChatRoom };
