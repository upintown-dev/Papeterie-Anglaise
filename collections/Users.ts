import type { CollectionConfig } from 'payload';

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Utilisateur', plural: 'Utilisateurs' },
  admin: {
    group: 'Administration',
    hideAPIURL: true,
    useAsTitle: 'email',
    hidden: ({ user }) => user?.role !== 'admin',
  },
  auth: true,
  access: {
    read: ({ req: { user } }) => {
      if (user?.role === 'admin') return true;
      return {
        id: {
          equals: user?.id,
        },
      };
    },
    create: ({ req: { user } }) => user?.role === 'admin',
    update: ({ req: { user } }) => {
      if (user?.role === 'admin') return true;
      return {
        id: {
          equals: user?.id,
        },
      };
    },
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'role',
      label: 'Rôle',
      type: 'select',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Client', value: 'client' },
      ],
      required: true,
      defaultValue: 'client',
      access: {
        update: ({ req: { user } }) => user?.role === 'admin',
      },
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data, req, operation }) => {
        if (operation === 'create') {
          // Check if this is the first user being created
          // Note: payload.find might need to be awaited or handled carefully during init
          // A safer check for first user in Payload is often done via the "is first user" logic in the admin UI
          // But to ensure role is set correctly:
          try {
            const users = await req.payload.find({
              collection: 'users',
              limit: 1,
            });
            if (users.totalDocs === 0) {
              data.role = 'admin';
            }
          } catch {
            // If error (e.g. DB not ready), we might be in init.
            // But usually this works.
          }
        }
        return data;
      },
    ],
  },
};
