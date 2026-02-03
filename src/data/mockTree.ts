import { UserNode } from '../models/UserNode';

/**
 * Mock tree data - 3 levels deep with side friends
 * Level 0: Root (Tôi)
 * Level 1: F1 friends (A, B, C)
 * Level 2: F2 friends (children of F1)
 * Level 3: F3 friends (children of F2)
 */
export const mockTreeData: UserNode = {
  id: 'root',
  name: 'Tôi',
  level: 0,
  avatar: 'https://i.pravatar.cc/150?img=1',
  children: [
    {
      id: 'f1-a',
      name: 'Nguyễn Văn A',
      level: 1,
      avatar: 'https://i.pravatar.cc/150?img=2',
      directFriendsCount: 5,
      joinDate: '2023-01-15',
      children: [
        {
          id: 'f2-a1',
          name: 'Trần Thị B',
          level: 2,
          avatar: 'https://i.pravatar.cc/150?img=3',
          directFriendsCount: 3,
          joinDate: '2023-02-20',
          children: [
            {
              id: 'f3-a1-1',
              name: 'Phạm Văn C',
              level: 3,
              avatar: 'https://i.pravatar.cc/150?img=4',
              directFriendsCount: 2,
              joinDate: '2023-03-10',
              children: [],
            },
            {
              id: 'f3-a1-2',
              name: 'Lê Thị D',
              level: 3,
              avatar: 'https://i.pravatar.cc/150?img=5',
              directFriendsCount: 1,
              joinDate: '2023-03-15',
              children: [],
            },
          ],
          // Side friends for B
          sideFriends: [
            {
              id: 'side-b-1',
              name: 'Hoàng Văn E',
              level: 2,
              avatar: 'https://i.pravatar.cc/150?img=6',
              directFriendsCount: 2,
              children: [],
            },
            // {
            //   id: 'side-b-2',
            //   name: 'Vũ Thị F',
            //   level: 2,
            //   avatar: 'https://i.pravatar.cc/150?img=7',
            //   directFriendsCount: 1,
            //   children: [],
            // },
          ],
        },
        {
          id: 'f2-a2',
          name: 'Đặng Văn G',
          level: 2,
          avatar: 'https://i.pravatar.cc/150?img=8',
          directFriendsCount: 4,
          joinDate: '2023-02-25',
          children: [
            {
              id: 'f3-a2-1',
              name: 'Bùi Thị H',
              level: 3,
              avatar: 'https://i.pravatar.cc/150?img=9',
              directFriendsCount: 0,
              joinDate: '2023-04-01',
              children: [],
            },
          ],
        },
      ],
      // Side friends for A
      sideFriends: [
        {
          id: 'side-a-1',
          name: 'Dương Văn I',
          level: 1,
          avatar: 'https://i.pravatar.cc/150?img=10',
          directFriendsCount: 3,
          children: [],
        },
      ],
    },
    {
      id: 'f1-b',
      name: 'Trịnh Thị K',
      level: 1,
      avatar: 'https://i.pravatar.cc/150?img=11',
      directFriendsCount: 3,
      joinDate: '2023-01-20',
      children: [
        {
          id: 'f2-b1',
          name: 'Mai Văn L',
          level: 2,
          avatar: 'https://i.pravatar.cc/150?img=12',
          directFriendsCount: 2,
          joinDate: '2023-03-05',
          children: [],
        },
        {
          id: 'f2-b2',
          name: 'Ngô Thị M',
          level: 2,
          avatar: 'https://i.pravatar.cc/150?img=13',
          directFriendsCount: 1,
          joinDate: '2023-03-12',
          children: [],
          sideFriends: [
            {
              id: 'side-m-1',
              name: 'Phan Văn N',
              level: 2,
              avatar: 'https://i.pravatar.cc/150?img=14',
              directFriendsCount: 2,
              children: [],
            },
          ],
        },
      ],
    },
    {
      id: 'f1-c',
      name: 'Lý Văn O',
      level: 1,
      avatar: 'https://i.pravatar.cc/150?img=15',
      directFriendsCount: 2,
      joinDate: '2023-01-25',
      children: [
        {
          id: 'f2-c1',
          name: 'Cao Thị P',
          level: 2,
          avatar: 'https://i.pravatar.cc/150?img=16',
          directFriendsCount: 1,
          joinDate: '2023-03-20',
          children: [],
        },
      ],
    },
  ],
  directFriendsCount: 3,
};
