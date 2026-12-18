.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1805 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1805 demo

grafico:
	./bin/ara1805 grafico > assets/grafico.svg

serve:
	./bin/ara1805 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1805 grafico > /tmp/ara1805-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1805-grafico-check.svg
	./bin/ara1805 demo > /dev/null
	./bin/ara1805 plan exemplo/ride.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
