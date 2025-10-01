import { Helmet } from 'react-helmet-async';

import { OnBoardingView } from 'src/sections/onboarding';

// ----------------------------------------------------------------------

export default function OnboardingPage() {
  return (
    <>
      <Helmet>
        <title>SkillifyMe - Onboarding</title>
      </Helmet>

      <OnBoardingView />
    </>
  );
}
