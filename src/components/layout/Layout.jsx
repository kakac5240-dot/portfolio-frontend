import { Outlet } from 'react-router-dom';
import { useGetPortfolioQuery } from '../../services/portfolioApi';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToHash from './ScrollToHash';
import ContactModal from '../sections/ContactModal';
import PageMessage from '../ui/PageMessage';

// Structure commune à toutes les pages : menu, contenu de la page, pied de page
export default function Layout() {
  const { data, isLoading, isError, refetch } = useGetPortfolioQuery();

  if (isLoading) return <PageMessage>Chargement…</PageMessage>;

  if (isError || !data?.profile) {
    return (
      <PageMessage>
        <p>Impossible de charger le portfolio.</p>
        <button onClick={refetch} className="mt-3 text-primary-light underline">Réessayer</button>
      </PageMessage>
    );
  }

  return (
    <>
      <ScrollToHash />
      <Navbar profile={data.profile} />
      <main>
        <Outlet context={data} />
      </main>
      <Footer profile={data.profile} />
      <ContactModal />
    </>
  );
}
