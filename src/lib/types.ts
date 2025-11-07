export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  rating: number;
  reviewsCount: number;
  joinedDate: string;
  courses: string[];
};

export type Resource = {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  imageHint: string;
  availability: 'Available' | 'Rented';
  price: {
    type: 'rent' | 'buy';
    amount: number;
  };
  user: User;
  location: string;
};

export type Review = {
  id: string;
  user: User;
  rating: number;
  comment: string;
  date: string;
};

export type MessageThread = {
    id: string;
    user: User;
    resource: Pick<Resource, 'id' | 'title' | 'imageUrl'>;
    lastMessage: string;
    lastMessageTimestamp: string;
    unreadCount: number;
};

export type Message = {
    id: string;
    senderId: string;
    text: string;
    timestamp: string;
};
