import { EntitySchema } from "typeorm";

const Message = new EntitySchema({
  name: "Message",
  tableName: "messages",
  columns: {
    id: { primary: true, type: "int", generated: true },
    senderId: { type: "int" },
    receiverId: { type: "int", nullable: true }, // private chat
    group: { type: "varchar", nullable: true },  // group chat
    content: { type: "text" },
    createdAt: { type: "timestamp", createDate: true }
  },
});

export default Message;
