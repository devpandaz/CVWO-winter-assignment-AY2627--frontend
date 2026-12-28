import { createContext } from 'react-router';
import type { Topic, User } from '~/lib/types';

export const topicContext = createContext<Topic>();
export const userContext = createContext<User>();
