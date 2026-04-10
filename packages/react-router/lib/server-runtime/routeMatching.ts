import type { DataRouteObject, Params, RouteObject } from "../router/utils";
import type { RouteBranch } from "../router/utils";
import { matchRoutesImpl } from "../router/utils";
import type { ServerRoute, ServerRouteManifest } from "./routes";

export interface RouteMatch<Route> {
  params: Params;
  pathname: string;
  route: Route;
}

export function matchServerRoutes(
  manifest: ServerRouteManifest,
  dataRoutes: DataRouteObject[],
  pathname: string,
  basename?: string,
  branches?: RouteBranch<DataRouteObject>[],
): RouteMatch<Omit<ServerRoute, "children">>[] | null {
  let matches = matchRoutesImpl(
    dataRoutes,
    pathname,
    basename ?? "/",
    false,
    branches,
  );
  if (!matches) return null;

  return matches.map((match) => ({
    params: match.params,
    pathname: match.pathname,
    route: manifest[match.route.id]!,
  }));
}
