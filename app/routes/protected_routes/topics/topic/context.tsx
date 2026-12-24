import { createContext } from 'react-router';
import type { Topic } from '~/lib/types';

export const topicContext = createContext<Topic>();
