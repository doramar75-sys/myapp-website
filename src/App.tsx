
import './App.css'

const base = import.meta.env.BASE_URL

const products = [
  {
    id: 'myapp',
    name: 'MYAPP',
    icon: 'myapp-icon.webp',
    headline: '使いたいアプリが、すぐ見つかる。',
    features: [
      'カテゴリー・フォルダによるアプリ整理',
      'アプリ検索・Google検索',
      'メモ・予定管理',
      '収支管理・勤務シフト',
      '歩数・体重などの日常記録',
      '電卓・時計',
      'MYファイルズとの紐付け'
    ],
    url: 'https://play.google.com/store/apps/details?id=com.smartlauncher.pixel'
  },
  {
    id: 'myfiles',
    name: 'MYファイルズ',
    icon: 'myfiles-icon.webp',
    headline: '写真も書類も、すぐ見つかる。',
    features: [
      '写真・書類・スクリーンショットの整理',
      'スクリーンショット・写真の自動登録',
      'OCRによる文字認識・検索',
      'スキャン・PDF / JPEG保存',
      '画像・PDFの連続スワイプ閲覧',
      'Google Driveへのバックアップと復元',
      'MYAPPとの紐付け'
    ],
    url: 'https://play.google.com/store/apps/details?id=com.myfiles.organizer'
  },
]

function FilesPreview() {
  return <div className="mf-demo" aria-hidden="true">
    <div className="demo-status"><span>12:00</span><span>● ▰</span></div>
    <div className="demo-title">MYFILES <span>MYAPP</span></div>
    <div className="demo-actions"><span>取込</span><span>スキャン</span><span>Drive</span></div>
    <div className="demo-search">⌕　登録済みファイルを検索</div>
    <div className="demo-tabs"><span>収納庫</span><span>書類</span><span>写真</span><span>＋</span></div>
    <div className="demo-label">収納庫 <span>6件</span></div>
    <div className="demo-grid">
      <div className="demo-item"><div className="demo-photo scenery"><i /></div><small>風景.jpg</small></div>
      <div className="demo-item"><div className="demo-paper"><b>書類</b><i/><i/><i/><i/></div><small>書類.pdf</small></div>
      <div className="demo-item"><div className="demo-paper demo-blue"><b>メモ</b><i/><i/><i/></div><small>メモ.pdf</small></div>
      <div className="demo-item"><div className="demo-photo sunset"><i /></div><small>写真.jpg</small></div>
      <div className="demo-item"><div className="demo-paper"><b>資料</b><i/><i/><i/><i/></div><small>資料.pdf</small></div>
      <div className="demo-item"><div className="demo-folder">▰</div><small>フォルダ</small></div>
    </div>
    <div className="demo-nav">◀　　　 ●　　　 ■</div>
  </div>
}

function App() {
  return <div className="brand-site" id="top">
    <header className="site-header wrap">
      <a className="wordmark" href="#top">
        <img src={`${base}myapp-icon.webp`} alt="" />
        MYシリーズ
      </a>
      <nav aria-label="メインメニュー">
        <a href="#products">アプリ紹介</a>
        <a href={`${base}usage.html`}>使い方ガイド</a>
        <a href="#contact">お問い合わせ</a>
        <a href={`${base}en/`} hrefLang="en">English</a>
      </nav>
    </header>

    <main>
      <section className="hero-v4 wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span/> Android対応 · 基本無料・広告なし</p>

          <h1 id="hero-title">
            <span>世の中から、</span>
            <span className="accent">めんどくさいをなくそう。</span>
          </h1>

          <p className="hero-lead">
            アプリも、写真も、書類も。<br/>
            探す時間を減らして、もっと快適に。<br/>
            MYシリーズで、日々の暮らしをシンプルに。
          </p>

          <div style={{
            border: '1px solid rgba(255,255,255,.15)',
            borderRadius: 16,
            padding: '18px 20px',
            marginTop: 24,
            background: 'rgba(255,255,255,.04)'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginBottom: 12
            }}>
              <img
                src={`${base}myapp-icon.webp`}
                alt="MYAPP"
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 10,
                  objectFit: 'contain'
                }}
              />
              <span style={{
                fontSize: 24,
                color: '#8be8fc'
              }}>↔</span>
              <img
                src={`${base}myfiles-icon.webp`}
                alt="MYファイルズ"
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 10,
                  objectFit: 'contain'
                }}
              />
            </div>

            <strong style={{ fontSize: 18 }}>
              2つのアプリで、もっと便利に。
            </strong>

            <p style={{
              fontSize: 14,
              lineHeight: 1.85,
              margin: '8px 0 0'
            }}>
              MYAPPとMYファイルズは、それぞれ単独でもご利用いただけます。
              両方をインストールすることで、アプリ・写真・書類・日常の記録を
              紐付けて、さらに便利にご利用いただけます。
            </p>
          </div>

          <p className="quiet hero-note">
            Google Play · Android対応
          </p>
        </div>

        <div className="hero-art" aria-label="MYシリーズの画面イメージ">
          <div className="orbit" aria-hidden="true"/>
          <div className="phone phone-back"><FilesPreview/></div>
          <div className="phone phone-front">
            <img src={`${base}myapp-screen.png`} alt="MYAPPのアプリ画面" />
          </div>
          <span className="art-label">
            MYAPP / MYファイルズ（画面イメージ）
          </span>
        </div>
      </section>

      <section className="wrap products-v4" id="products" aria-label="アプリ紹介・ダウンロード">
        <div className="section-line">
          <h2>2つのアプリで、もっと快適に。</h2>
          <a href={`${base}usage.html`}>使い方ガイド →</a>
        </div>

        <div className="product-grid">
          {products.map(product =>
            <article className="glass product-card" id={product.id} key={product.id}>
              <div className="product-title">
                <img src={`${base}${product.icon}`} alt=""/>
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.headline}</p>
                </div>
              </div>

              <ul className="pr-list">
                {product.features.map(feature =>
                  <li key={feature}>
                    <span aria-hidden="true">✓</span>{feature}
                  </li>
                )}
              </ul>

              <a className="blue-button product-download"
                href={product.url}
                target="_blank"
                rel="noopener noreferrer">
                Google Playでダウンロード
                <span aria-hidden="true">↓</span>
              </a>

              <div className="card-footer">
                <span>基本無料 · 広告なし</span>
                <a href={`${base}usage.html#${product.id}`}>使い方 →</a>
              </div>
            </article>
          )}
        </div>
      </section>

      <section className="wrap mission">
        <h2>アプリとファイルを、<span className="accent">ひとつにつなぐ。</span></h2>
        <p>
          MYAPPでアプリや日常の記録を整理。<br/>
          MYファイルズで写真や書類を整理。<br/>
          カテゴリーとタグを紐付けて、必要な情報へすぐにアクセスできます。
        </p>
      </section>

      <section className="wrap extra-v4" aria-label="その他のご案内">

        <details className="glass">
          <summary>
            <span>初めてご利用の方へ</span>
            <span className="plus">＋</span>
          </summary>
          <p>
            MYファイルズで写真やスクリーンショットが自動登録されない場合は、
            設定画面から対象の自動登録を一度OFFにして、再度ONにしてください。
            必要なアクセス権限も許可してください。
          </p>
          <p>
            大切なデータは定期的にバックアップすることをおすすめします。
          </p>
        </details>

        <details className="glass">
          <summary>
            <span>プラグイン</span>
            <span className="plus">＋</span>
          </summary>
          <p>
            メモ・予定、収支管理、勤務シフト、日常の健康記録、
            電卓、時計など、必要な機能をご利用いただけます。
          </p>
          <p>
            健康記録は個人の日常記録を目的としたものであり、
            医療上の診断や治療を目的としたものではありません。
          </p>
        </details>

        <details className="glass">
          <summary>
            <span>オーダーメイド</span>
            <span className="plus">＋</span>
          </summary>
          <p>
            こんな機能が欲しい。こんな作業をもっと簡単にしたい。
            日常の不便や改善アイデアを募集しています。
          </p>
          <p>
            個別の専用機能やオーダーメイド開発についてもご相談いただけます。
            制作の可否や費用は個別にご案内します。
          </p>
          <a href="mailto:myapp.team2026@gmail.com?subject=MYAPP%20オーダーメイド相談">
            メールで相談する →
          </a>
        </details>

        <details className="glass" id="contact">
          <summary>
            <span>お問い合わせ</span>
            <span className="plus">＋</span>
          </summary>
          <p>不具合報告・改善提案・ご質問はこちらへ。</p>
          <a href="mailto:myapp.team2026@gmail.com">
            myapp.team2026@gmail.com
          </a>
        </details>

      </section>

      <section className="wrap mission">
        <h2>世の中から、<span className="accent">めんどくさいをなくそう。</span></h2>
        <p>日々の暮らしを、もっとシンプルに。</p>
      </section>
    </main>

    <footer className="wrap site-footer" style={{ flexWrap: 'wrap', gap: 12 }}>
      <span>© MYシリーズ</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
        <a href={`${base}usage.html`}>使い方・ご利用前の注意事項</a>
        <a href={`${base}privacy.html`}>プライバシーポリシー</a>
        <a href={`${base}terms.html`}>利用規約</a>
      </div>
    </footer>
  </div>
}

export default App
