import type { Permission, } from "~/lib/types";

export function checkUserCanModerate(
  userPermissions: Permission[] | null,
): (what: Permission["name"]) => boolean {
  return (what: Permission["name"]) => {
    if (userPermissions === null) {
      return false;
    }
    if (
      userPermissions.length == 1 &&
      userPermissions[0].name == "Everything"
    ) {
      return true;
    }
    return userPermissions.some((m) => m.name == what);
  };
}
