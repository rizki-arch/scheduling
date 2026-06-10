// Dashboard MUI components
import ArgonButton from "components/ArgonButton";
import ArgonBox from "components/ArgonBox";

// Dashboard MUI context
import { useArgonController } from "context";

import UserService from "../../utils/keycloak";

function SidenavFooter() {
  const [controller] = useArgonController();
  const { miniSidenav, darkSidenav } = controller;

  return (
    <ArgonBox opacity={miniSidenav ? 0 : 1} sx={{ transition: "opacity 200ms linear" }}>
      <ArgonBox display="flex" flexDirection="column">
        <ArgonButton
          onClick={() => UserService.doLogout()}
          rel="noreferrer"
          color="info"
          size="small"
          fullWidth
          mb={2}
        >
          Sign-out
        </ArgonButton>
      </ArgonBox>
    </ArgonBox>
  );
}

export default SidenavFooter;
