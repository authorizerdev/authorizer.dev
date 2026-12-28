import { REFS } from "../constants/links";
import { Section } from "./ui";

const testimonials = [
	{
		description:
			'First time I found Authorizer at Product Hunt I fall in love with this. Then I realize this is a perfect fit solution for me. So, I want to say thank you for building an amazing product. Especially as you made it Open Source.',
		user: 'Aris Ripandi',
		link: 'https://twitter.com/riipandi',
	},
	{
		description:
			'Authorizer simplifies the implementation of a login system and is fast and light on resources. The React.js library also vastly simplifies the implementation of state management in a project. The author, Lakhan Samani, is also extremely helpful and easy to work with. Overall, Authorizer saves numerous hours of headaches and provides a great experience for developers.',
		user: 'Rattley',
		link: 'https://github.com/0t4u/',
	},
	{
		description: `I have been working on an edutainment product for the past few months. The authentication, authorization flow was one of the tasks that I had to take care of. I used the Authorizer for the same and it did not take me much time, from integration with the product to setting it up on the cloud. It was a great experience as a developer to be able to use an open-source solution to a fairly complex problem with such ease. Thanks to the authorizer team.`,
		user: 'Nitesh Agarwal',
		link: 'https://github.com/agarwal-nitesh',
	},
	{
		description: `Authorization/Authentication has been always big pain but I found Authorizer is the simplest and fastest way of building auth service for our app. I also was able to partially adopt our own customized authentication flow with Authorizer because they provide flexible enough libs and APIs. I would not be able to fine other product that can handle this easily. Truly, all in one solution ever.`,
		user: 'Peter Choi',
		link: 'https://github.com/peter-wd-1',
	},
];

export default function Testimonials() {
	return (
		<Section
			id="testimonials"
			title="What developers say"
			lead={
				<>
					Questions, or a story of your own? Join the{' '}
					<a href={REFS.discord} className="font-semibold text-blue-600 underline-offset-4 hover:underline">
						Discord community
					</a>{' '}
					or{' '}
					<a
						href="https://docs.google.com/forms/d/e/1FAIpQLSentFcPBkpSVvDYD1cp_nckFQLPHHpGcdbkwz2nJHbGhlremg/viewform?usp=sf_link"
						className="font-semibold text-blue-600 underline-offset-4 hover:underline"
					>
						share your experience
					</a>
					.
				</>
			}
		>
			<div className="gap-10 md:columns-2">
				{testimonials.map((t) => (
					<figure key={t.user} className="mb-10 break-inside-avoid border-t-2 border-slate-900 pt-4">
						<blockquote className="text-lg leading-relaxed text-slate-800">{t.description}</blockquote>
						<figcaption className="mt-5 text-sm">
							<a
								href={t.link}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-block py-1 font-semibold text-slate-900 hover:text-blue-600"
							>
								{t.user}
							</a>
						</figcaption>
					</figure>
				))}
			</div>
		</Section>
	);
}
