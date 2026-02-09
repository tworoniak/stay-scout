import { createBrowserRouter, redirect } from 'react-router-dom';

import RootLayout from './root';
import { rootLoader } from './root.loader';

import RouteErrorBoundary from './error-boundary';
import { requireRole } from './auth';

import Home from '../routes/home';
import Login from '../routes/login';
import { loginAction } from '../routes/login.action';

import Stays from '../routes/stays/stays';
import { staysLoader } from '../routes/stays/stays.loader';
import { staysAction } from '../routes/stays/stays.action';

import StayLayout from '../routes/stays/stay-layout';
import { stayLayoutLoader } from '../routes/stays/stay-layout.loader';
import StayIndex from '../routes/stays/stay-index';

import StayReviews from '../routes/stays/stay-reviews';
import { stayReviewsLoader } from '../routes/stays/stay-reviews.loader';
import { stayReviewsAction } from '../routes/stays/stay-reviews.action';

import StayAvailability from '../routes/stays/stay-availability';
import { stayAvailabilityLoader } from '../routes/stays/stay-availability.loader';
import { stayAvailabilityAction } from '../routes/stays/stay-availability.action';

import Trips from '../routes/trips/trips';
import { tripsLoader } from '../routes/trips/trips.loader';
import TripDetail from '../routes/trips/trip-detail';
import { tripDetailLoader } from '../routes/trips/trip-detail.loader';
import { tripCancelAction } from '../routes/trips/trip-cancel.action';

import HostLayout from '../routes/host/host-layout';
import { hostLoader } from '../routes/host/host.loader';
import HostIndex from '../routes/host/host-index';
import HostListings from '../routes/host/host-listings';
import { hostListingsLoader } from '../routes/host/host-listings.loader';

async function logoutLoader() {
  localStorage.removeItem('stayscout:session');
  throw redirect('/');
}

export const router = createBrowserRouter([
  {
    id: 'root',
    path: '/',
    element: <RootLayout />,
    loader: rootLoader,
    errorElement: <RouteErrorBoundary />,
    children: [
      { index: true, element: <Home /> },

      {
        path: 'login',
        element: <Login />,
        action: loginAction,
      },
      {
        path: 'logout',
        loader: logoutLoader,
      },

      {
        path: 'stays',
        element: <Stays />,
        loader: staysLoader,
        action: staysAction, // e.g. toggle favorite via POST with fetcher
        errorElement: <RouteErrorBoundary title='Couldn’t load stays' />,
      },
      {
        path: 'stays/:stayId',
        element: <StayLayout />,
        loader: stayLayoutLoader,
        errorElement: <RouteErrorBoundary title='Stay not found' />,
        children: [
          { index: true, element: <StayIndex /> },
          {
            path: 'reviews',
            element: <StayReviews />,
            loader: stayReviewsLoader,
            action: stayReviewsAction,
            errorElement: <RouteErrorBoundary title='Reviews error' />,
          },
          {
            path: 'availability',
            element: <StayAvailability />,
            loader: stayAvailabilityLoader,
            action: stayAvailabilityAction,
            errorElement: <RouteErrorBoundary title='Availability error' />,
          },
        ],
      },

      {
        path: 'trips',
        element: <Trips />,
        loader: tripsLoader,
        errorElement: <RouteErrorBoundary title='Trips error' />,
      },
      {
        path: 'trips/:tripId',
        element: <TripDetail />,
        loader: tripDetailLoader,
        errorElement: <RouteErrorBoundary title='Trip error' />,
      },
      //   {
      //     path: 'trips/:tripId/cancel',
      //     action: tripCancelAction,
      //     loader: async (_args: LoaderFunctionArgs) => {
      //       // if someone navigates here directly, bounce
      //       throw redirect('/trips');
      //     },
      {
        path: 'trips/:tripId/cancel',
        action: tripCancelAction,
        loader: () => {
          throw redirect('/trips');
        },
      },

      {
        path: 'host',
        element: <HostLayout />,
        loader: async (args) => {
          await requireRole(args.request, 'host');
          return hostLoader();
        },
        errorElement: <RouteErrorBoundary title='Host portal error' />,
        children: [
          { index: true, element: <HostIndex /> },
          {
            path: 'listings',
            element: <HostListings />,
            loader: hostListingsLoader,
          },
        ],
      },
    ],
  },
]);
