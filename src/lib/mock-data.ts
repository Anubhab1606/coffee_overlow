import type { Resource, User, Review, MessageThread, Message } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const mockUsers: User[] = [
  { id: 'u1', name: 'Alice Johnson', avatarUrl: 'https://picsum.photos/seed/user1/100/100', rating: 4.8, reviewsCount: 12, joinedDate: '2023-08-15', courses: ['CS101', 'MATH203'] },
  { id: 'u2', name: 'Bob Williams', avatarUrl: 'https://picsum.photos/seed/user2/100/100', rating: 4.5, reviewsCount: 8, joinedDate: '2023-09-01', courses: ['BIO101', 'CHEM101'] },
  { id: 'u3', name: 'Charlie Brown', avatarUrl: 'https://picsum.photos/seed/user3/100/100', rating: 4.9, reviewsCount: 20, joinedDate: '2022-11-20', courses: ['CHEM101', 'PHYS201'] },
  { id: 'u4', name: 'Diana Miller', avatarUrl: 'https://picsum.photos/seed/user4/100/100', rating: 4.2, reviewsCount: 5, joinedDate: '2024-01-10', courses: ['HIST101', 'ENGL202'] },
];

const getImage = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    if (!img) return { imageUrl: 'https://picsum.photos/seed/default/600/400', imageHint: 'placeholder' };
    return { imageUrl: img.imageUrl, imageHint: img.imageHint };
}

export const mockResources: Resource[] = [
  {
    id: 'r1',
    title: 'Advanced Calculus Textbook',
    description: 'Slightly used textbook for MATH301. No markings inside. Latest edition. Can meet at the library.',
    category: 'Textbooks',
    ...getImage('calculus-book'),
    availability: 'Available',
    price: { type: 'buy', amount: 45 },
    user: mockUsers[0],
    location: 'Main Library',
  },
  {
    id: 'r2',
    title: 'General Biology I Notes',
    description: 'Complete and detailed handwritten notes for BIO101. Includes diagrams and key concepts.',
    category: 'Notes',
    ...getImage('biology-notes'),
    availability: 'Available',
    price: { type: 'buy', amount: 15 },
    user: mockUsers[1],
    location: 'Science Building',
  },
  {
    id: 'r3',
    title: 'Chemistry Lab Coat',
    description: 'Standard white lab coat, size M. Used for one semester. Clean and in good condition.',
    category: 'Lab Equipment',
    ...getImage('lab-coat'),
    availability: 'Rented',
    price: { type: 'rent', amount: 5 },
    user: mockUsers[2],
    location: 'Chemistry Department',
  },
  {
    id: 'r4',
    title: 'World History: Ancient Civilizations',
    description: 'Hardcover textbook for HIST101. Excellent condition.',
    category: 'Textbooks',
    ...getImage('history-textbook'),
    availability: 'Available',
    price: { type: 'buy', amount: 30 },
    user: mockUsers[3],
    location: 'Humanities Hall',
  },
  {
    id: 'r5',
    title: 'Intro to Psychology Study Guide',
    description: 'Comprehensive study guide with practice questions and summaries for PSYC101.',
    category: 'Study Materials',
    ...getImage('psychology-guide'),
    availability: 'Available',
    price: { type: 'buy', amount: 20 },
    user: mockUsers[0],
    location: 'Student Union',
  },
  {
    id: 'r6',
    title: 'Studio Art Paint Set',
    description: 'Barely used set of acrylic paints and brushes for ART110.',
    category: 'Other',
    ...getImage('art-supplies'),
    availability: 'Available',
    price: { type: 'rent', amount: 8 },
    user: mockUsers[1],
    location: 'Arts Building',
  },
  {
    id: 'r7',
    title: 'Universal Laptop Charger',
    description: 'Lost yours? Rent this one for a few days. Comes with multiple tips.',
    category: 'Electronics',
    ...getImage('laptop-charger'),
    availability: 'Rented',
    price: { type: 'rent', amount: 3 },
    user: mockUsers[2],
    location: 'Tech Center',
  },
  {
    id: 'r8',
    title: 'ECO101 Lecture Slides',
    description: 'Full printed set of lecture slides for Microeconomics. Great for exam prep.',
    category: 'Notes',
    ...getImage('economics-slides'),
    availability: 'Available',
    price: { type: 'buy', amount: 10 },
    user: mockUsers[3],
    location: 'Business School',
  },
];

export const mockReviews: Review[] = [
    { id: 'rev1', user: mockUsers[1], rating: 5, comment: 'Great seller, fast communication and the book was in perfect condition!', date: '2024-05-20' },
    { id: 'rev2', user: mockUsers[2], rating: 4, comment: 'Item was as described. A bit slow to respond to messages but overall a good transaction.', date: '2024-05-18' },
    { id: 'rev3', user: mockUsers[3], rating: 5, comment: 'Super helpful and friendly. Would definitely transact with again.', date: '2024-05-15' },
];

export const resourceCategories = [
    { label: 'Textbooks', value: 'textbooks' },
    { label: 'Notes', value: 'notes' },
    { label: 'Lab Equipment', value: 'lab-equipment' },
    { label: 'Study Materials', value: 'study-materials' },
    { label: 'Electronics', value: 'electronics' },
    { label: 'Other', value: 'other' },
];

export const mockMessageThreads: MessageThread[] = [
    { id: 'thread1', user: mockUsers[1], resource: { id: 'r1', title: 'Advanced Calculus Textbook', imageUrl: getImage('calculus-book').imageUrl }, lastMessage: 'Hey! Is this still available?', lastMessageTimestamp: '2024-05-21T10:30:00Z', unreadCount: 1 },
    { id: 'thread2', user: mockUsers[3], resource: { id: 'r3', title: 'Chemistry Lab Coat', imageUrl: getImage('lab-coat').imageUrl }, lastMessage: 'Perfect, I will pick it up tomorrow.', lastMessageTimestamp: '2024-05-20T15:00:00Z', unreadCount: 0 },
    { id: 'thread3', user: mockUsers[0], resource: { id: 'r8', title: 'ECO101 Lecture Slides', imageUrl: getImage('economics-slides').imageUrl }, lastMessage: 'Can you meet at the cafe?', lastMessageTimestamp: '2024-05-21T11:00:00Z', unreadCount: 2 },
];

export const mockMessages: Record<string, Message[]> = {
    'thread1': [
        { id: 'msg1', senderId: 'u2', text: 'Hey! Is this still available?', timestamp: '2024-05-21T10:30:00Z' },
        { id: 'msg2', senderId: 'u1', text: 'Yes it is!', timestamp: '2024-05-21T10:31:00Z' },
        { id: 'msg3', senderId: 'u2', text: 'Great, can I pick it up today?', timestamp: '2024-05-21T10:32:00Z' },
    ],
    'thread2': [
        { id: 'msg4', senderId: 'u4', text: 'I would like to rent the lab coat.', timestamp: '2024-05-20T14:55:00Z' },
        { id: 'msg5', senderId: 'u3', text: 'Sure, it is available for rent.', timestamp: '2024-05-20T14:56:00Z' },
        { id: 'msg6', senderId: 'u4', text: 'Perfect, I will pick it up tomorrow.', timestamp: '2024-05-20T15:00:00Z' },
    ],
    'thread3': [
        { id: 'msg7', senderId: 'u1', text: 'Hi, are the ECO101 slides still for sale?', timestamp: '2024-05-21T10:58:00Z' },
        { id: 'msg8', senderId: 'u4', text: 'Yes, they are.', timestamp: '2024-05-21T10:59:00Z' },
        { id: 'msg9', senderId: 'u1', text: 'Can you meet at the cafe?', timestamp: '2024-05-21T11:00:00Z' },
    ]
};


// Server-side data fetching functions to simulate API calls
export async function getResources(): Promise<Resource[]> {
  // In a real app, this would be a database call
  return Promise.resolve(mockResources);
}

export async function getResourceById(id: string): Promise<Resource | undefined> {
  return Promise.resolve(mockResources.find(r => r.id === id));
}

export async function getReviewsForResource(resourceId: string): Promise<Review[]> {
    // Mocking reviews for a specific resource
    return Promise.resolve(mockReviews);
}

export async function getMessageThreads(): Promise<MessageThread[]> {
    return Promise.resolve(mockMessageThreads);
}

export async function getMessagesForThread(threadId: string): Promise<{thread?: MessageThread, messages: Message[]}> {
    const thread = mockMessageThreads.find(t => t.id === threadId);
    const messages = mockMessages[threadId] || [];
    return Promise.resolve({ thread, messages });
}

export async function getUserById(userId: string): Promise<User | undefined> {
    return Promise.resolve(mockUsers.find(u => u.id === userId));
}
