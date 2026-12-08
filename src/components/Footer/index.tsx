import { Row, Col } from "antd";
import { withTranslation, TFunction } from "react-i18next";
import { useHistory, useLocation } from "react-router-dom";
import Container from "../../common/Container";
import {
  FooterSection,
  Title,
  NavLink,
  Extra,
  LogoContainer,
  LogoImage,
  Para,
  Large,
  ActionLink,
  Chat,
  FooterMeta,
  Language,
} from "./styles";

const Footer = ({ t }: { t: TFunction }) => {
  const history = useHistory();
  const location = useLocation();

  const navigateAndScroll = (id: string) => {
    if (location.pathname !== "/" && location.pathname !== "/home") {
      history.push("/");
      setTimeout(() => {
        const element = document.getElementById(id) as HTMLDivElement | null;
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 120);
      return;
    }
    const element = document.getElementById(id) as HTMLDivElement | null;
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <FooterSection>
        <Container>
          <Row justify="space-between" gutter={[24, 32]}>
            <Col lg={9} md={10} sm={24} xs={24}>
              <Language>{t("Contact")}</Language>
              <ActionLink onClick={() => navigateAndScroll("contact")}>
                {t("Schedule a School Walkthrough")}
              </ActionLink>
              <Para>
                {t(
                  "Have questions about onboarding your institution to Studigo? Reach out to our team."
                )}
              </Para>
              <a href="mailto:hello@studigo.live">
                <Chat>hello@studigo.live</Chat>
              </a>
            </Col>
            <Col lg={5} md={7} sm={12} xs={24}>
              <Title>{t("Platform")}</Title>
              <ActionLink onClick={() => navigateAndScroll("about")}>
                {t("Admin Portal")}
              </ActionLink>
              <ActionLink onClick={() => navigateAndScroll("about")}>
                {t("Teacher Mobile App")}
              </ActionLink>
              <ActionLink onClick={() => navigateAndScroll("about")}>
                {t("Student & Guardian App")}
              </ActionLink>
              <ActionLink onClick={() => navigateAndScroll("mission")}>
                {t("17 ERP Modules")}
              </ActionLink>
            </Col>
            <Col lg={5} md={7} sm={12} xs={24}>
              <Title>{t("Policy & Security")}</Title>
              <Large
                to="/privacy-policy"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                {t("Privacy Policy")}
              </Large>
              <ActionLink onClick={() => navigateAndScroll("product")}>
                {t("Passkey MFA & Zero-SMS")}
              </ActionLink>
              <a href="mailto:privacy@studigo.live">
                <Para style={{ marginTop: "0.5rem", width: "100%" }}>
                  privacy@studigo.live
                </Para>
              </a>
            </Col>
            <Col lg={5} md={10} sm={12} xs={24}>
              <Title>{t("Location")}</Title>
              <Para style={{ width: "100%" }}>Studigo Technologies</Para>
              <Para style={{ width: "100%" }}>Dhaka, Bangladesh</Para>
              <Para style={{ width: "100%", marginTop: "0.5rem" }}>
                studigo.live
              </Para>
            </Col>
          </Row>
        </Container>
      </FooterSection>
      <Extra>
        <Container border={true}>
          <Row
            justify="space-between"
            align="middle"
            style={{ paddingTop: "2rem" }}
            gutter={[16, 16]}
          >
            <Col>
              <NavLink
                to="/"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                <LogoContainer>
                  <LogoImage src="/img/studigo-logo.png" alt="Studigo" />
                </LogoContainer>
              </NavLink>
            </Col>
            <Col>
              <FooterMeta>
                <span>© {new Date().getFullYear()} Studigo. All rights reserved.</span>
                <Large
                  to="/privacy-policy"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  style={{ marginBottom: 0, fontSize: "14px" }}
                >
                  {t("Privacy Policy")}
                </Large>
              </FooterMeta>
            </Col>
          </Row>
        </Container>
      </Extra>
    </>
  );
};

export default withTranslation()(Footer);
