export type Confession = {
  id: string;
  content: string;
  createdAt: string;
  status: "new" | "archived";
};

const inbox: Confession[] = [];

export function addConfession(content: string) {
  const item: Confession = {
    id: crypto.randomUUID(),
    content,
    createdAt: new Date().toISOString(),
    status: "new",
  };
  inbox.unshift(item);
  return item;
}

export function getInbox() {
  return inbox;
}

export function archiveConfession(id: string) {
  const item = inbox.find((x) => x.id === id);
  if (item) item.status = "archived";
}
