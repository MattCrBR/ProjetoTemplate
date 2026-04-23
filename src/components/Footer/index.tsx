import { Row, Col } from "antd";
import { withTranslation, TFunction } from "react-i18next";
import Container from "../../common/Container";
import {
  FooterSection,
  Title,
  NavLink,
  Extra,
  LogoContainer,
  Para,
  Large,
  Chat,
  Empty,
  FooterContainer,
  Language,
} from "./styles";

const Footer = ({ t }: { t: TFunction }) => {
  return (
    <>
      <FooterSection>
        <Container>
          <Row justify="space-between">
            <Col lg={10} md={10} sm={12} xs={12}>
              <Language>{t("Contato")}</Language>
              <Large to="/">{t("Fale com a gente")}</Large>
              <Para>{t("Tem alguma dúvida? Entre em contato conosco.")}</Para>
              <a href="mailto:contato@lume3d.com.br">
                <Chat>{t("Enviar e-mail")}</Chat>
              </a>
            </Col>
            <Col lg={8} md={8} sm={12} xs={12}>
              <Title>{t("Institucional")}</Title>
              <Large to="/">{t("Sobre nós")}</Large>
              <Large to="/">{t("Política de privacidade")}</Large>
              <Large to="/">{t("Termos de uso")}</Large>
            </Col>
            <Col lg={6} md={6} sm={12} xs={12}>
              <Empty />
              <Large to="/">{t("Central de ajuda")}</Large>
              <Large to="/">{t("Suporte ao cliente")}</Large>
            </Col>
          </Row>
          <Row justify="space-between">
            <Col lg={10} md={10} sm={12} xs={12}>
              <Empty />
              <Language>{t("Endereço")}</Language>
              <Para>Sorocaba, São Paulo</Para>
              <Para>Brasil</Para>
            </Col>
            <Col lg={8} md={8} sm={12} xs={12}>
              <Title>{t("Navegue")}</Title>
              <Large to="/">{t("Produtos")}</Large>
              <Large to="/">{t("Missão")}</Large>
              <Large to="/">{t("Contato")}</Large>
            </Col>
          </Row>
        </Container>
      </FooterSection>
      <Extra>
        <Container border={true}>
          <Row
            justify="space-between"
            align="middle"
            style={{ paddingTop: "3rem" }}
          >
            <NavLink to="/">
              <LogoContainer>
                <img src="/img/lume3dbranco.png" alt="Lume3D" height="50px" />
              </LogoContainer>
            </NavLink>
            <FooterContainer>
              <p style={{ color: "#d5d8dd", fontSize: "0.9rem" }}>© 2025 Lume3D — Todos os direitos reservados</p>
            </FooterContainer>
          </Row>
        </Container>
      </Extra>
    </>
  );
};

export default withTranslation()(Footer);