import { Elysia } from 'elysia';
import { notificationsRoutes } from '../notification/routes';

export const routes = new Elysia()
  .use(notificationsRoutes)