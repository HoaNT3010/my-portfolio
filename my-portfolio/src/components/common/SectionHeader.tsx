interface Props {
  content?: string;
}

export const SectionHeader = ({ content = "Header" }: Props) => {
  return <h1 className="text-4xl font-bold">{content}</h1>;
};
