import axios from 'axios';
import { AMTPurl } from '../routes/Api';

export const AMTPapi = axios.create({
  baseURL: AMTPurl,
  headers: {
    'Content-Type': 'application/json',
  },
});
