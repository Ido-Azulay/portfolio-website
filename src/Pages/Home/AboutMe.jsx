export default function AboutMe() {
    return (
        <section id="AboutMe" className="about--section">
            <div className="about--inner">
                <div className="about--visual">
                    <img
                        src="/img/about me logo.svg"
                        alt="Personal IA monogram"
                        className="about--logo"
                    />
                </div>

                <div className="about--content">
                    <p className="about--eyebrow">
                        <span className="about--eyebrow--line" />
                        02 / ABOUT
                    </p>

                    <h2 className="about--heading">
                        A bit about me
                    </h2>

                    <div className="about--text">
                        <p>
                            I'm Ido Azulay, a Computer Science graduate
                            who enjoys building software, solving problems,
                            and working with people.
                        </p>

                        <p>
                            Alongside my degree, I gained three years of
                            experience at CBRE in building operations,
                            handling technical and operational incidents,
                            coordinating with service teams, and supervising
                            staff during shifts. This experience strengthened
                            my ability to troubleshoot problems, manage
                            priorities, and take responsibility.
                        </p>

                        <p>
                            Through academic and personal projects, I've
                            gained hands-on experience in full-stack
                            development, REST APIs, relational databases,
                            data processing, and software testing.
                            I particularly enjoy understanding how systems
                            work and identifying the root causes of problems.
                        </p>

                        <p>
                            Outside of technology, I'm a guitarist and enjoy
                            travelling. My varied background has shaped how
                            I communicate, adapt, and approach challenges
                            from different perspectives.
                        </p>

                        <p>
                            I'm currently seeking my first opportunity in
                            the software industry, where I can contribute,
                            develop my technical skills, and take on
                            meaningful challenges.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}