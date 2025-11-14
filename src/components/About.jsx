const About = () => {
  return (
    <section id="about" className="bg-gray-100 py-16 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6 text-gray-800">About Me</h2>

        {/* Profile Image */}
        <img
          src="https://media.licdn.com/dms/image/v2/D5603AQGWTqEkRPDeOg/profile-displayphoto-crop_800_800/B56Zowgc.WJwAI-/0/1761750407399?e=1763596800&v=beta&t=lej8rY6OMA3bjkCaNQffSfcpH80mHeS6JAnA8L7OKRM"
          alt="Neha Fathima"
          className="w-40 h-40 rounded-full mx-auto mb-6 shadow-lg object-cover"
        />

        {/* About Text */}
        <p className="text-gray-600 leading-relaxed text-lg">
          Hi! I'm <span className="font-semibold text-cyan-600">Neha Fathima</span>, 
          a passionate Full Stack Developer currently pursuing my studies in Information Science and Engineering.  
          I love building responsive web applications using modern technologies like 
          <span className="font-medium"> React.js, Node.js, and MongoDB</span>.  
          I’m also interested in cloud deployment Since full stack apps need hosting, deployment and scaling.
        </p>

        {/* Education Section */}
        <div className="mt-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-3">Education</h3>
          <p className="text-gray-600">Pursuing B.E in Information Science and Engineering at T John Institute Of Technology</p>
          <p className="text-gray-600">Year: 2023–2027</p>
        </div>
      </div>
    </section>
  );
};

export default About;
