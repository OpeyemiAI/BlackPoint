import Faq from '@/components/main/Main/Faq';

const Legal = () => {
  const data = [
    {
      title: 'Privacy Policy',
      content:
        '  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rerum dignissimos             autem accusantium maxime consequuntur odio inventore dolore vero atque. Quam perferendis ullam blanditiis illo animi, incidunt voluptate sunt similique explicabo nemo officiis aspernatur modi repudiandae vitae dolores perspiciatis cum exercitationem atque vel delectus quia ipsum? Beatae modi ullam perspiciatis suscipit?',
    },
    {
      title: 'Legal Duty',
      content:
        '  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rerum dignissimos             autem accusantium maxime consequuntur odio inventore dolore vero atque. Quam perferendis ullam blanditiis illo animi, incidunt voluptate sunt similique explicabo nemo officiis aspernatur modi repudiandae vitae dolores perspiciatis cum exercitationem atque vel delectus quia ipsum? Beatae modi ullam perspiciatis suscipit?',
    },
    {
      title: 'Consent',
      content:
        '  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rerum dignissimos             autem accusantium maxime consequuntur odio inventore dolore vero atque. Quam perferendis ullam blanditiis illo animi, incidunt voluptate sunt similique explicabo nemo officiis aspernatur modi repudiandae vitae dolores perspiciatis cum exercitationem atque vel delectus quia ipsum? Beatae modi ullam perspiciatis suscipit?',
    },
  ];
  return (
    <div className="mt-12">
      <h1 className="text-center text-3xl font-semibold text-primary-foreground md:text-5xl">
        Legal and Privacy Policy
      </h1>

      <section className="mx-auto mt-12 flex flex-col gap-3 px-4 sm:w-2/3 md:px-0">
        {data.map((item) => (
          <div>
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="mt-4 text-sm text-accent">{item.content}</p>
          </div>
        ))}
      </section>

      <Faq />
    </div>
  );
};

export default Legal;
