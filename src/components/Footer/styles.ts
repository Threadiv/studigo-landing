import styled from "styled-components";
import { Link } from "react-router-dom";

export const FooterSection = styled("footer")`
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
  padding: 3.5rem 0 2.5rem;
`;

export const Title = styled("h4")`
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 1rem;
  letter-spacing: -0.01em;

  @media screen and (max-width: 414px) {
    padding: 0.75rem 0 0.25rem;
  }
`;

export const NavLink = styled(Link)`
  display: block;
  font-size: 1rem;
  transition: all 0.2s ease-in-out;

  &:hover,
  &:active,
  &:focus {
    color: #2910dc;
  }
`;

export const Extra = styled("section")`
  background: #f8fafc;
  position: relative;
  width: 100%;
  margin-right: auto;
  margin-left: auto;
  padding-bottom: 2.5rem;
`;

export const LogoContainer = styled("div")`
  display: flex;
  align-items: center;
  position: relative;
`;

export const LogoImage = styled("img")`
  height: 34px;
  width: auto;
  display: block;
`;

export const Para = styled("div")`
  color: #475569;
  font-size: 14px;
  line-height: 1.6;
  width: 85%;
`;

export const Large = styled(Link)`
  font-size: 15px;
  color: #334155;
  cursor: pointer;
  line-height: 24px;
  display: block;
  margin-bottom: 0.625rem;
  transition: all 0.2s ease-in-out;
  max-width: max-content;

  &:hover {
    color: #ff751f;
    text-underline-position: under;
    text-decoration: #ff751f underline;
  }
`;

export const ActionLink = styled("button")`
  background: transparent;
  border: none;
  padding: 0;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 15px;
  color: #334155;
  cursor: pointer;
  line-height: 24px;
  display: block;
  margin-bottom: 0.625rem;
  text-align: left;
  transition: all 0.2s ease-in-out;

  &:hover {
    color: #ff751f;
    text-underline-position: under;
    text-decoration: #ff751f underline;
  }
`;

export const Chat = styled("p")`
  color: #2910dc;
  font-size: 15px;
  font-weight: 600;
  max-width: fit-content;
  border-bottom: 1px solid #2910dc;
  cursor: pointer;
  margin-top: 1rem;
  transition: all 0.25s ease-in-out;

  &:hover {
    border-bottom: 1px solid #ff751f;
    color: #ff751f;
  }
`;

export const FooterMeta = styled("div")`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  color: #64748b;
  font-size: 14px;
  flex-wrap: wrap;
`;

export const Language = styled("h4")`
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 1rem;
  letter-spacing: -0.01em;

  @media screen and (max-width: 414px) {
    padding: 0.75rem 0 0.25rem;
  }
`;
