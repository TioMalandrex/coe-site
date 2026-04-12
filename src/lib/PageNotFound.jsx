import { Link, useLocation } from 'react-router-dom';
import { Shield, ArrowLeft } from 'lucide-react';


export default function PageNotFound() {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center px-6">
            <div className="text-center max-w-md">
                <Shield size={48} className="text-primary/40 mx-auto mb-6" />
                <h1 className="font-oswald font-bold text-8xl text-primary/20 leading-none">404</h1>
                <div className="h-0.5 w-16 bg-primary mx-auto my-4" />
                <h2 className="font-oswald font-bold text-2xl text-foreground tracking-widest uppercase mb-3">Página Não Encontrada</h2>
                <p className="text-muted-foreground font-inter text-sm leading-relaxed mb-8">
                    A página que procura não existe ou foi movida.
                </p>
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-oswald font-semibold text-sm tracking-widest uppercase hover:bg-primary/90 transition-all"
                >
                    <ArrowLeft size={14} />
                    Voltar ao Início
                </Link>
                <p className="text-center text-xs text-muted-foreground mt-8 font-inter italic opacity-50">
                    "Pelo nome, pela glória!"
                </p>
            </div>
        </div>
    );
}