import { useState } from "react";
import { Row, Col, Drawer } from "antd";
import { withTranslation, TFunction } from "react-i18next";
import { useHistory, useLocation } from "react-router-dom";
import Container from "../../common/Container";
import { Button } from "../../common/Button";
import {
  HeaderSection,
  LogoContainer,
  LogoImage,
  Burger,
  NotHidden,
  Menu,
  CustomNavLinkSmall,
  Label,
  Outline,
  Span,
} from "./styles";

const Header = ({ t }: { t: TFunction }) => {
  const [visible, setVisibility] = useState(false);
  const history = useHistory();
  const location = useLocation();

  const toggleButton = () => {
    setVisibility(!visible);
  };

  const navigateAndScroll = (id: string) => {
    setVisibility(false);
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

  const navigateToPrivacy = () => {
    setVisibility(false);
    history.push("/privacy-policy");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const MenuItem = () => {
    return (
      <>
        <CustomNavLinkSmall onClick={() => navigateAndScroll("about")}>
          <Span>{t("Platform")}</Span>
        </CustomNavLinkSmall>
        <CustomNavLinkSmall onClick={() => navigateAndScroll("mission")}>
          <Span>{t("Modules")}</Span>
        </CustomNavLinkSmall>
        <CustomNavLinkSmall onClick={() => navigateAndScroll("product")}>
          <Span>{t("Security")}</Span>
        </CustomNavLinkSmall>
        <CustomNavLinkSmall onClick={navigateToPrivacy}>
          <Span>{t("Privacy Policy")}</Span>
        </CustomNavLinkSmall>
        <CustomNavLinkSmall
          style={{ width: "180px" }}
          onClick={() => navigateAndScroll("contact")}
        >
          <Span>
            <Button>{t("Request Demo")}</Button>
          </Span>
        </CustomNavLinkSmall>
      </>
    );
  };

  return (
    <HeaderSection>
      <Container>
        <Row justify="space-between" align="middle">
          <LogoContainer to="/" aria-label="Studigo homepage">
            <LogoImage src="/img/studigo-logo.png" alt="Studigo" />
          </LogoContainer>
          <NotHidden>
            <MenuItem />
          </NotHidden>
          <Burger onClick={toggleButton}>
            <Outline />
          </Burger>
        </Row>
        <Drawer closable={false} open={visible} onClose={toggleButton}>
          <Col style={{ marginBottom: "2.5rem" }}>
            <Label onClick={toggleButton}>
              <Col span={12}>
                <Menu>Menu</Menu>
              </Col>
              <Col span={12}>
                <Outline />
              </Col>
            </Label>
          </Col>
          <MenuItem />
        </Drawer>
      </Container>
    </HeaderSection>
  );
};

export default withTranslation()(Header);
