import prisma from '../config/database';
import { Category, MenuItem } from '@prisma/client';

export interface CreateMenuItemData {
  name: string;
  description?: string;
  price: number;
  category: Category;
  image?: string;
  available?: boolean;
}

export interface UpdateMenuItemData {
  name?: string;
  description?: string;
  price?: number;
  category?: Category;
  image?: string;
  available?: boolean;
}

const getAll = async () => {
  return await prisma.menuItem.findMany({
    orderBy: { createdAt: 'desc' },
  });
};

const getById = async (id: string) => {
  const item = await prisma.menuItem.findUnique({
    where: { id },
  });

  if (!item) {
    throw new Error('Menu item not found');
  }

  return item;
};

const create = async (data: CreateMenuItemData) => {
  return await prisma.menuItem.create({
    data,
  });
};

const update = async (id: string, data: UpdateMenuItemData) => {
  const item = await prisma.menuItem.findUnique({
    where: { id },
  });

  if (!item) {
    throw new Error('Menu item not found');
  }

  return await prisma.menuItem.update({
    where: { id },
    data,
  });
};

const remove = async (id: string) => {
  const item = await prisma.menuItem.findUnique({
    where: { id },
  });

  if (!item) {
    throw new Error('Menu item not found');
  }

  await prisma.menuItem.delete({
    where: { id },
  });

  return { message: 'Menu item deleted successfully' };
};

const toggleAvailability = async (id: string) => {
  const item = await prisma.menuItem.findUnique({
    where: { id },
  });

  if (!item) {
    throw new Error('Menu item not found');
  }

  return await prisma.menuItem.update({
    where: { id },
    data: {
      available: !item.available,
    },
  });
};

export const menuService = {
  getAll,
  getById,
  create,
  update,
  remove,
  toggleAvailability,
};

