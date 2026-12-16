import Main from "@/components/main";
import Container from "@/components/shared/container";
import Section from "@/components/shared/section";
import OTPAuthForm from "../OTP-auth-form";

export default async function SignIn() {
  return (
    <Main>
      <Section>
        <Container>
          <div className="relative flex  items-center w-full">
            <OTPAuthForm />
          </div>
        </Container>
      </Section>
    </Main>
  );
}
