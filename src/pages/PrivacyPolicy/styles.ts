import styled from "styled-components";
import { Link } from "react-router-dom";

export const PolicySection = styled("section")`
  padding: 5rem 0 6rem;
  max-width: 860px;
  margin: 0 auto;

  @media only screen and (max-width: 768px) {
    padding: 3rem 0 4rem;
  }
`;

export const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: #2910dc;
  margin-bottom: 2rem;
  transition: color 0.2s ease-in-out;

  &:hover {
    color: #ff751f;
  }
`;

export const PolicyTitle = styled("h1")`
  font-size: 44px;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 0.75rem;
  letter-spacing: -0.025em;

  @media only screen and (max-width: 768px) {
    font-size: 32px;
  }
`;

export const PolicyMeta = styled("p")`
  font-size: 15px;
  color: #64748b;
  margin-bottom: 2.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
`;

export const PolicyBlock = styled("div")`
  margin-bottom: 2.25rem;
`;

export const SectionHeading = styled("h2")`
  font-size: 22px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 0.75rem;
  letter-spacing: -0.015em;
`;

export const BodyText = styled("p")`
  font-size: 16px;
  line-height: 1.7;
  color: #334155;
  margin-bottom: 0.85rem;
`;

export const PolicyList = styled("ul")`
  margin: 0.5rem 0 1rem 1.25rem;
  padding: 0;
  color: #334155;
  font-size: 16px;
  line-height: 1.7;

  li {
    margin-bottom: 0.5rem;
  }

  strong {
    color: #0f172a;
    font-weight: 600;
  }
`;

export const ContactBox = styled("div")`
  margin-top: 2.5rem;
  padding: 1.5rem 1.75rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
`;
