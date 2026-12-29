import { Link } from "react-router";

export default function AccountHome() {
  return (
    <>
      <Link to="/account/change-username">Change Username</Link>
      <Link to="/account/change-password">Change Password</Link>
    </>
  );
}
