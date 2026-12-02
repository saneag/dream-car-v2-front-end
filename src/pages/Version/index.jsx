import React from 'react';

import axios from '../../utils/axios';
import formatBuiltAt from '../../utils/formatBuiltAt';

import styles from './styles.module.scss';

const frontendVersion = {
    commit: import.meta.env.REACT_APP_GIT_COMMIT || 'unknown',
    builtAt: import.meta.env.REACT_APP_BUILT_AT || null,
    environment: import.meta.env.MODE,
};

function Card({ title, version }) {
    const rows = [
        ['Commit', version.commit || 'unknown'],
        ['Built', formatBuiltAt(version.builtAt)],
    ];
    if (version.environment) rows.push(['Environment', version.environment]);

    return (
        <section className={styles.card}>
            <h2>{title}</h2>
            <dl>
                {rows.map(([label, value]) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}

function Version() {
    const [backend, setBackend] = React.useState(null);
    const [failed, setFailed] = React.useState(false);

    React.useEffect(() => {
        axios
            .get('version')
            .then((response) => setBackend(response.data))
            .catch(() => setFailed(true));
    }, []);

    return (
        <main className={styles.root}>
            <h1>Version</h1>
            <div className={styles.cards}>
                <Card title='Frontend' version={frontendVersion} />
                {backend ? (
                    <Card title='Backend' version={backend} />
                ) : (
                    <section className={styles.card}>
                        {failed
                            ? 'Could not load the backend version.'
                            : 'Loading...'}
                    </section>
                )}
            </div>
        </main>
    );
}

export default Version;
