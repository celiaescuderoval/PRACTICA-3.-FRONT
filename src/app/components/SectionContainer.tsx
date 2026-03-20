"use client";

type Props = {
  children: React.ReactNode;
};

const SectionContainer = ({ children }: Props) => {
  return <section className="sectionContainer">{children}</section>;
};

export default SectionContainer;