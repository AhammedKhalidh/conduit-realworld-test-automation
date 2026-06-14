import { CallAnApi } from '@serenity-js/rest';
import axios from 'axios';

const baseURL = process.env.TEST_BASE_URL ?? 'http://localhost:3001';

export const apiAbility = () =>
  CallAnApi.using(
    axios.create({
      baseURL,
    })
  );

export const callApiAs = (token: string) =>
  CallAnApi.using(
    axios.create({
      baseURL,
      headers: {
        Authorization: `Token ${token}`,
      },
    })
  );
