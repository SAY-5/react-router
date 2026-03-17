import type { Params, RouteObject } from "../router/utils";
import type { RouteBranch } from "../router/utils";
import { matchRoutesImpl } from "../router/utils";
import type { ServerRoute } from "./routes";

export interface RouteMatch<Route> {
  params: Params;
  pathname: string;
  route: Route;
}

export function matchServerRoutes(
  routes: ServerRoute[],
  pathname: string,
  basename?: string,
  branches?: RouteBranch[],
): RouteMatch<ServerRoute>[] | null {
  let matches = matchRoutesImpl(
    routes as unknown as RouteObject[],
    pathname,
    basename ?? "/",
    false,
    branches,
  );
  if (!matches) return null;

  return matches.map((match) => ({
    params: match.params,
    pathname: match.pathname,
    route: match.route as unknown as ServerRoute,
  }));
}
